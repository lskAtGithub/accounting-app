from collections.abc import AsyncIterable
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy.exc import IntegrityError
from sqlmodel import SQLModel
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.api.router import api_router
from app.db.session import engine
from app.schemas.response import fail


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterable[None]:
    SQLModel.metadata.create_all(engine)
    yield


app = FastAPI(title="记账APP", lifespan=lifespan)
app.include_router(api_router)


@app.exception_handler(StarletteHTTPException)
async def http_error(request: Request, exc: StarletteHTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content=fail(str(exc.detail)).model_dump(),
    )


@app.exception_handler(RequestValidationError)
async def validate_error(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content=fail("请求参数不合法").model_dump(),
    )


@app.exception_handler(Exception)
async def server_error(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content=fail("服务器错误", exc).model_dump(),
    )


@app.exception_handler(IntegrityError)
async def conflict_error(request: Request, exc: IntegrityError):
    return JSONResponse(
        status_code=409,
        content=fail("数据已存在，请勿重复添加", exc).model_dump(),
    )
