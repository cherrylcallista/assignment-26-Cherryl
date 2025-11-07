import { Layout, Typography, Button } from "antd"
import { SetStateAction } from "react"
const { Header } = Layout
const { Title } = Typography

type HeaderComponent = {
    setIsModalVisible: React.Dispatch<SetStateAction<boolean>>
}

function HeaderComponent({ setIsModalVisible }: HeaderComponent) {
    return (
        <Header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4">
            <Title level={2} style={{ color: "white", marginBottom: 0 }}>
                Student Data Registry
            </Title>

            <Button 
                type="primary" 
                size="large"
                onClick={() => setIsModalVisible(true)}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md"
            >
                Add New Student
            </Button>
        </Header>
    )
}

export default HeaderComponent
