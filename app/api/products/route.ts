import { db } from "../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [products] = await db.query(
    "SELECT * FROM products"
  );

  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const body = await req.json();

  await db.query(
    "INSERT INTO products(name, price) VALUES (?, ?)",
    [body.name, body.price]
  );

  return NextResponse.json({
    success: true,
  });
}

export async function PUT(req: Request) {
  const body = await req.json();

  await db.query(
    "UPDATE products SET name=?, price=? WHERE id=?",
    [body.name, body.price, body.id]
  );

  return NextResponse.json({
    success: true,
  });
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await db.query(
    "DELETE FROM products WHERE id=?",
    [body.id]
  );

  return NextResponse.json({
    success: true,
  });
}