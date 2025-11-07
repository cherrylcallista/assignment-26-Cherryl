import { NextResponse } from 'next/server'
import data from "@/db"
const students = data.students


export async function GET() {
    return NextResponse.json(students, { status: 200 })
}

export async function POST(req: Request) {
    const body = await req.json();
    const currentStudentArrLength = (students.length + 1).toString()
    const newStudent = { id: `S${currentStudentArrLength.padStart(3, "0")}`, ...body } 

    students.push(newStudent)
    return NextResponse.json(newStudent, { status: 201 })
}