"use client"
import { StudentTypes } from "@/utils/Types";
import { Modal, Form, Input, Button, message } from "antd"
import { SetStateAction, useEffect, useState } from "react";

type EditStudentFormTypes = {
    currentStudent: StudentTypes
    isEditModalVisible: boolean,
    setIsEditModalVisible: React.Dispatch<SetStateAction<boolean>>,
    setStudents: React.Dispatch<SetStateAction<StudentTypes[]>>,
}

function EditStudentForm({ currentStudent, isEditModalVisible, setIsEditModalVisible, setStudents }: EditStudentFormTypes) {
    const [ isSubmitting, setIsSubmitting ] = useState(false);
    const [ form ] = Form.useForm();
    const [ messageApi, contextHolder ] = message.useMessage();

    useEffect(() => {
        if (isEditModalVisible && currentStudent) {
            form.setFieldsValue(currentStudent);
        }
    }, [ isEditModalVisible, currentStudent, form ]);

    function handleCancel() {
        setIsEditModalVisible(false);
        form.resetFields();
    }

    async function onFinish(values: StudentTypes) {
        setIsSubmitting(true);
        console.log("Edit values: ", values)

        try {
            const response = await fetch(`/api/students/${values.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            })

            if (!response.ok) {
                throw new Error('Failed to update student');
            }

            setStudents(prev => {
                return prev.map(p => p.id === values.id ? values : p)
            })

            messageApi.success(`Successfully updated ${values.name} - ${values.id}`)
            setIsEditModalVisible(false);
            form.resetFields();
        } catch (error) {
            console.error('Submission failed:', error);
            messageApi.error("Failed to edit student")
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            { contextHolder }
            <Modal
                title={<span className="text-xl font-semibold">{` Edit Student - ${currentStudent.id} `}</span>}
                open={isEditModalVisible}
                onCancel={handleCancel}
                footer={null} 
                confirmLoading={isSubmitting}
            >
                <Form
                    form={form}
                    name="edit_student_form"
                    layout="vertical"
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item
                        name="id"
                        label="id"
                        hidden
                    >
                        <Input  />
                    </Form.Item>

                    <Form.Item
                        name="name"
                        label="Student Name"
                        rules={[{ required: true, message: "Please input the student's name!" }]}
                    >
                        <Input placeholder="e.g., Jane Doe" />
                    </Form.Item>

                    <Form.Item
                        name="age"
                        label="Student Age"
                        rules={[{ required: true, message: 'Please input the your current age!' }]}
                    >
                        <Input placeholder="e.g., 17" />
                    </Form.Item>

                    <Form.Item
                        name="grade"
                        label="Average grade"
                        rules={[{ required: true, message: 'Please input your average grade!' }]}
                    >
                        <Input placeholder="e.g., A+" />
                    </Form.Item>

                    <Form.Item className="mt-6">
                    <Button 
                        type="primary" 
                        htmlType="submit" 
                        loading={isSubmitting}
                        className="w-full h-10 bg-green-600 hover:bg-green-700 rounded-lg"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    )
}

export default EditStudentForm
