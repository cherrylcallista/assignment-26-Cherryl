"use client"
import { Modal, Form, Input, Button, message } from "antd"
import { SetStateAction, useState } from "react";

type NewStudentFormTypes = {
    isModalVisible: boolean,
    setIsModalVisible: React.Dispatch<SetStateAction<boolean>>
}

type StudentFormValues = {
    "name": string,
    "age": number,
    "grade": string,
}

function NewStudentForm({ isModalVisible, setIsModalVisible }: NewStudentFormTypes) {
    const [ isSubmitting, setIsSubmitting ] = useState(false);
    const [ form ] = Form.useForm();
    const [ messageApi, contextHolder ] = message.useMessage()

    function handleCancel() {
        setIsModalVisible(false);
        form.resetFields();
    }

    async function onFinish(values: StudentFormValues) {
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            })

            if (!response.ok) {
                throw new Error('Failed to add student');
            }
            
            const data = await response.json()

            messageApi.success(`Successfully added ${values.name} - ${data.id}`)
            setIsModalVisible(false);
            form.resetFields();
        } catch (error) {
            console.error('Submission failed:', error);
            messageApi.error("Failed to add student")
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            { contextHolder }
            <Modal
                title={<span className="text-xl font-semibold">Register New Student</span>}
                open={isModalVisible}
                onCancel={handleCancel}
                footer={null} 
                confirmLoading={isSubmitting}
            >
                <Form
                    form={form}
                    name="new_student_form"
                    layout="vertical"
                    onFinish={onFinish}
                    autoComplete="off"
                >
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
                        {isSubmitting ? 'Submitting...' : 'Submit New Student'}
                    </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    )
}

export default NewStudentForm
