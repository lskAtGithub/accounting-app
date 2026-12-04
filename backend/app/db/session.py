from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import sessionmaker
from sqlmodel import Session, create_engine

from app.core.config import settings

engine = create_engine(settings.database_url, connect_args={"check_same_thread": False})
SessionFactory = sessionmaker(engine, class_=Session, expire_on_commit=False)

def get_session() -> Iterator[Session]:
    with SessionFactory() as session:
        yield session

SessionType = Annotated[Session, Depends(get_session)]
