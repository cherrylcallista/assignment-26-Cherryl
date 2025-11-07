"use client"
import { useEffect, useState } from "react";
import HeaderComponent from "./HeaderComponent";
import DataDisplay from "./DataDisplay";
import NewStudentForm from "./NewStudentForm";
import { StudentTypes } from "@/utils/Types";
import EditStudentForm from "./EditStudentForm";

function AppLayout() {
    const [ students, setStudents ] = useState<StudentTypes[]>([]);
    const [ isLoading, setIsLoading ] = useState(true);
    const [ isModalVisible, setIsModalVisible ] = useState(false);
    const [ isEditModalVisible, setIsEditModalVisible ] = useState(false);
    const [ currentStudent, setCurrentStudent ] = useState<StudentTypes>({
        id: "",
        name: "",
        age: 0,
        grade: "",
    });

    async function fetchStudents() {
        try {
            const response = await fetch('/api/students', {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            })

            if (!response.ok) {
                throw new Error('Failed to fetch students');
            }

            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error("Error fetching students:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [ students ]); 

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
            <HeaderComponent 
                setIsModalVisible={setIsModalVisible}
            />

            <div className="mx-auto bg-white p-6 md:p-10 rounded-xl shadow-2xl">

                <DataDisplay 
                    isLoading={isLoading}
                    students={students}
                    setStudents={setStudents}
                    setIsEditModalVisible={setIsEditModalVisible}
                    setCurrentStudent={setCurrentStudent}
                />

                <NewStudentForm 
                    isModalVisible={isModalVisible}
                    setIsModalVisible={setIsModalVisible}
                />  

                <EditStudentForm 
                    isEditModalVisible={isEditModalVisible}
                    setIsEditModalVisible={setIsEditModalVisible}
                    currentStudent={currentStudent}
                    setStudents={setStudents}
                />
            </div>
        </div>
    )
}

export default AppLayout
