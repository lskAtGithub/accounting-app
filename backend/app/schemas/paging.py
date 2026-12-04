from pydantic import BaseModel


class Pagination[T](BaseModel):
    page: int = 1
    size: int = 10
    total: int = 0
    data: list[T] = []
