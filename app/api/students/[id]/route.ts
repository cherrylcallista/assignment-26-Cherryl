import data from "@/db"
import { StudentTypes } from "@/utils/Types";
import { NextRequest, NextResponse } from "next/server";
const students = data.students

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string; }>}) {
    const { id } = await params

    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return NextResponse.json({ message: "Student not found" }, { status: 404 });
    }

    students.splice(studentIndex, 1);
    
    return NextResponse.json({ message: "Student deleted successfully" }, { status: 200 });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string; }>}) {
    const { id } = await params
    const updatedStudent: StudentTypes = await request.json();

    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return NextResponse.json({ message: "Student not found" }, { status: 404 });
    }

    students.splice(studentIndex, 1, updatedStudent);
    
    return NextResponse.json({ message: "Student updated successfully" }, { status: 200 });
}