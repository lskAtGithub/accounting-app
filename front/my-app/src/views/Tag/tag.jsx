import { useState } from 'react'
import TradeTag from '@/components/TagComp/TagComp'
import ColorPicker from '@/components/ColorPicker/ColorPicker'
import Dialog from '@/components/Dialog/Dialog'
import MessageBox from '@/components/MessageBox/MessageBox'
import EmptyComp from '@/components/EmptyComp/EmptyComp'
import './tag.css'

const initialTags = [
  { id: 1, name: '必要', color: '#f56c6c' },
  { id: 2, name: '可报销', color: '#409eff' },
  { id: 3, name: '固定', color: '#67c23a' },
  { id: 4, name: '囤货', color: '#e6a23c' },
  { id: 5, name: '工作日', color: '#909399' },
  { id: 6, name: '旅行', color: '#9a60b4' },
  { id: 7, name: 'AA', color: '#3ba272' },
]

const emptyDialog = {
  visible: false,
  mode: 'add',
  targetId: null,
  name: '',
  color: '#409eff',
}

function Tag() {
  const [tags, setTags] = useState(initialTags)
  const [dialog, setDialog] = useState(emptyDialog)

  const openAdd = () => setDialog({ ...emptyDialog, visible: true })

  const openEdit = tag =>
    setDialog({
      visible: true,
      mode: 'edit',
      targetId: tag.id,
      name: tag.name,
      color: tag.color,
    })

  const closeDialog = () => setDialog(d => ({ ...d, visible: false }))

  const submit = () => {
    const name = dialog.name.trim()
    if (!name) {
      MessageBox.alert('标签名称不能为空', '校验失败', { type: 'warning' })
      return
    }
    const duplicated = tags.some(t => t.name === name && t.id !== dialog.targetId)
    if (duplicated) {
      MessageBox.alert(`标签「${name}」已存在`, '校验失败', { type: 'warning' })
      return
    }

    if (dialog.mode === 'add') {
      const id = Math.max(0, ...tags.map(t => t.id)) + 1
      setTags(prev => [...prev, { id, name, color: dialog.color }])
    } else {
      setTags(prev =>
        prev.map(t => (t.id === dialog.targetId ? { ...t, name, color: dialog.color } : t)),
      )
    }
    closeDialog()
  }

  const remove = tag => {
    MessageBox.confirm(`确定删除标签「${tag.name}」吗？`, '删除确认', {
      type: 'warning',
    }).then(action => {
      if (action !== 'confirm') return
      setTags(prev => prev.filter(t => t.id !== tag.id))
    })
  }

  return (
    <div className='tag-page'>
      <div className='tag-head'>
        <span className='tag-count'>共 {tags.length} 个标签</span>
        <button className='tag-add' onClick={openAdd}>
          + 新增标签
        </button>
      </div>

      <EmptyComp text='还没有标签，先新增一个吧'>
        {tags.length > 0 && (
          <div className='tag-cloud'>
            {tags.map(tag => (
              <TradeTag
                key={tag.id}
                size='large'
                color={tag.color}
                editable
                closable
                onEdit={() => openEdit(tag)}
                onDelete={() => remove(tag)}
              >
                {tag.name}
              </TradeTag>
            ))}
          </div>
        )}
      </EmptyComp>

      <Dialog
        visible={dialog.visible}
        title={dialog.mode === 'add' ? '新增标签' : '编辑标签'}
        onConfirm={submit}
        onCancel={closeDialog}
      >
        <label className='tag-form-label'>标签名称</label>
        <input
          className='tag-form-input'
          value={dialog.name}
          autoFocus
          placeholder='请输入标签名称'
          onChange={e => setDialog(d => ({ ...d, name: e.target.value }))}
          onKeyDown={e => e.key === 'Enter' && submit()}
        />
        <label className='tag-form-label'>标签颜色</label>
        <ColorPicker value={dialog.color} onChange={color => setDialog(d => ({ ...d, color }))} />
        <div className='tag-form-preview'>
          <TradeTag size='large' color={dialog.color}>
            {dialog.name || '预览'}
          </TradeTag>
        </div>
      </Dialog>
    </div>
  )
}

export default Tag
