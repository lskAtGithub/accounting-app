from pydantic import BaseModel


class ApiResponse[T](BaseModel):
    code: int = 0
    data: T | None = None
    message: str = ""


def fail[T](msg: str = "fail", data: T | None = None):
    return ApiResponse(code=400, data=data, message=msg)


def success[T](data: T | None = None, msg: str = "success"):
    return ApiResponse(code=0, data=data, message=msg)
