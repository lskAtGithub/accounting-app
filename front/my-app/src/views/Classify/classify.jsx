import { useState } from 'react'
import Dialog from '@/components/Dialog/Dialog'
import MessageBox from '@/components/MessageBox/MessageBox'
import EmptyComp from '@/components/EmptyComp/EmptyComp'
import './classify.css'

const initialTree = [
  {
    id: 1,
    name: '餐饮',
    children: [
      { id: 11, name: '早餐', children: [] },
      { id: 12, name: '午餐', children: [] },
      { id: 13, name: '晚餐', children: [] },
    ],
  },
  {
    id: 2,
    name: '交通',
    children: [
      { id: 21, name: '地铁', children: [] },
      { id: 22, name: '打车', children: [] },
    ],
  },
  {
    id: 3,
    name: '购物',
    children: [{ id: 31, name: '日用', children: [] }],
  },
  { id: 4, name: '居住', children: [] },
]

function mapNodes(nodes, fn) {
  return nodes.map(node => {
    const next = fn(node)
    return {
      ...next,
      children: next.children ? mapNodes(next.children, fn) : [],
    }
  })
}

function removeNode(nodes, id) {
  return nodes
    .filter(node => node.id !== id)
    .map(node => ({
      ...node,
      children: node.children ? removeNode(node.children, id) : [],
    }))
}

function countNodes(nodes) {
  return nodes.reduce((sum, node) => sum + 1 + countNodes(node.children || []), 0)
}

function Classify() {
  const [tree, setTree] = useState(initialTree)
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [dialog, setDialog] = useState({
    visible: false,
    mode: 'add',
    targetId: null,
    name: '',
  })

  const nextId = () => Math.max(...collectIds(tree), 0) + 1

  const openAdd = parentId =>
    setDialog({ visible: true, mode: 'add', targetId: parentId, name: '' })

  const openEdit = node =>
    setDialog({
      visible: true,
      mode: 'edit',
      targetId: node.id,
      name: node.name,
    })

  const closeDialog = () => setDialog(d => ({ ...d, visible: false }))

  const submit = () => {
    const name = dialog.name.trim()
    if (!name) {
      MessageBox.alert('分类名称不能为空', '校验失败', { type: 'warning' })
      return
    }
    if (dialog.mode === 'add') {
      const node = { id: nextId(), name, children: [] }
      setTree(prev =>
        dialog.targetId === null
          ? [...prev, node]
          : mapNodes(prev, n =>
              n.id === dialog.targetId ? { ...n, children: [...(n.children || []), node] } : n,
            ),
      )
      if (dialog.targetId !== null) {
        setCollapsed(prev => {
          const next = new Set(prev)
          next.delete(dialog.targetId)
          return next
        })
      }
    } else {
      setTree(prev => mapNodes(prev, n => (n.id === dialog.targetId ? { ...n, name } : n)))
    }
    closeDialog()
  }

  const remove = node => {
    const childCount = countNodes(node.children || [])
    MessageBox.confirm(
      childCount > 0
        ? `删除「${node.name}」将同时删除其 ${childCount} 个子分类，是否继续？`
        : `确定删除分类「${node.name}」吗？`,
      '删除确认',
      { type: 'warning' },
    ).then(action => {
      if (action !== 'confirm') return
      setTree(prev => removeNode(prev, node.id))
    })
  }

  const toggle = id =>
    setCollapsed(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })

  const renderNode = (node, level) => {
    const hasChildren = node.children.length > 0
    const isCollapsed = collapsed.has(node.id)

    return (
      <li key={node.id} className='tree-node'>
        <div className='tree-row' style={{ paddingLeft: level * 22 }}>
          <span
            className={`tree-arrow${hasChildren ? '' : ' placeholder'}${
              isCollapsed ? ' collapsed' : ''
            }`}
            onClick={() => hasChildren && toggle(node.id)}
          >
            ›
          </span>
          <span className='tree-name'>{node.name}</span>
          <span className='tree-ops'>
            <button className='tree-op' onClick={() => openAdd(node.id)}>
              新增
            </button>
            <button className='tree-op' onClick={() => openEdit(node)}>
              编辑
            </button>
            <button className='tree-op danger' onClick={() => remove(node)}>
              删除
            </button>
          </span>
        </div>
        {hasChildren && !isCollapsed && (
          <ul className='tree-children'>
            {node.children.map(child => renderNode(child, level + 1))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <div className='classify-page'>
      <div className='classify-head'>
        <span className='classify-count'>共 {countNodes(tree)} 个分类</span>
        <button className='classify-add' onClick={() => openAdd(null)}>
          + 新增一级分类
        </button>
      </div>

      <EmptyComp text='还没有分类，先新增一个吧'>
        {tree.length > 0 && <ul className='tree-root'>{tree.map(node => renderNode(node, 0))}</ul>}
      </EmptyComp>

      <Dialog
        visible={dialog.visible}
        title={dialog.mode === 'add' ? '新增分类' : '编辑分类'}
        onConfirm={submit}
        onCancel={closeDialog}
      >
        <label className='form-label'>分类名称</label>
        <input
          className='form-input'
          value={dialog.name}
          autoFocus
          placeholder='请输入分类名称'
          onChange={e => setDialog(d => ({ ...d, name: e.target.value }))}
          onKeyDown={e => e.key === 'Enter' && submit()}
        />
      </Dialog>
    </div>
  )
}

function collectIds(nodes) {
  return nodes.reduce((ids, node) => [...ids, node.id, ...collectIds(node.children || [])], [])
}

export default Classify
