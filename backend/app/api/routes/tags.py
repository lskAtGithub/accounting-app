from fastapi import APIRouter
from app.schemas.response import ApiResponse, success, fail

router = APIRouter(prefix="/tags", tags=["tags"])


@router.get("/list")
def get_tags_list() -> ApiResponse[list]:
    return success(["tag1", "tag2", "tag3"])
