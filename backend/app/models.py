from sqlalchemy import Column, Integer, String, Float, Boolean, JSON, DateTime
from sqlalchemy.sql import func
from .database import Base

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    composition = Column(String)
    division = Column(String) # e.g. PRIMA, AUSPIN
    therapeutic = Column(String)
    mrp = Column(Float) # Retail Price
    ptr = Column(Float) # Wholesale Price
    pts = Column(Float) # Stockist Price
    stock = Column(Boolean, default=True)
    img = Column(String)

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    total = Column(Float)
    status = Column(String, default="Processing")
    shipping_address = Column(JSON) # Stores JSON address
    payment_method = Column(String) # COD, Bank, UPI
    created_at = Column(DateTime(timezone=True), server_default=func.now())