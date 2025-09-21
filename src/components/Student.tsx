import {
    Button,
    Typography,
    Popconfirm,
    Modal,
    Form,
    Input,
    Row,
    Col,
    Card,
    DatePicker,
  } from "antd";
  import { memo, useEffect, useState } from "react";
  import type { FormProps } from "antd";
  import dayjs from "dayjs";
  import { api } from "../api";
  
  interface DataType {
    fname: string;
    lname: string;
    phone: string;
    gender: string;
    birthDay: string;
    id: string;
  }
  
  type FieldType = {
    fname: string;
    lname: string;
    phone: string;
    gender: string;
    birthDay: string;
  };
  
  const Student: React.FC = () => {
    const [data, setData] = useState<DataType[]>([]);
    const [reload, setReload] = useState(false);
    const [form] = Form.useForm();
  
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
  
    
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await api.get("/blog");
          setData(response.data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchData();
    }, [reload]);
  

    const handleDelete = async (id: string) => {
      try {
        await api.delete(`/blog/${id}`);
        setReload((p) => !p);
      } catch (err) {
        console.error(err);
      }
    };
  

    const handleEdit = (item: DataType) => {
      form.setFieldsValue({
        ...item,
        birthDay: dayjs(item.birthDay), 
      });
      setEditId(item.id);
      setIsEdit(true);
      setIsModalOpen(true);
    };
  
    
    const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
      try {
        const payload = {
          ...values,
          birthDay: values.birthDay
            ? dayjs(values.birthDay).format("YYYY-MM-DD")
            : "",
        };
  
        if (isEdit && editId) {
          await api.put(`/blog/${editId}`, payload);
        } else {
          await api.post("/blog", payload);
        }
  
        setReload((p) => !p);
        form.resetFields();
        setIsModalOpen(false);
        setIsEdit(false);
        setEditId(null);
      } catch (err) {
        console.error(err);
      }
    };
  
    return (
      <div className="container mx-auto py-6">
        <div className="bg-slate-200 p-4 rounded-lg flex justify-between items-center">
          <Typography.Title level={3} className="!mb-0">
            Student CRUD
          </Typography.Title>
          <Button
            onClick={() => {
              setIsModalOpen(true);
              setIsEdit(false);
              form.resetFields();
            }}
            type="primary"
          >
            + Add Student
          </Button>
        </div>
  
        <Modal
          title={isEdit ? "Update Student" : "Create Student"}
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          footer={false}
        >
          <Form
            name="student-form"
            form={form}
            onFinish={onFinish}
            layout="vertical"
            autoComplete="off"
          >
            <Form.Item<FieldType>
              label="Firstname"
              name="fname"
              rules={[{ required: true, message: "Firstname kiriting" }]}
            >
              <Input />
            </Form.Item>
  
            <Form.Item<FieldType>
              label="Lastname"
              name="lname"
              rules={[{ required: true, message: "Lastname kiriting" }]}
            >
              <Input />
            </Form.Item>
  
            <Form.Item<FieldType>
              label="Gender"
              name="gender"
              rules={[{ required: true, message: "Gender kiriting" }]}
            >
              <Input />
            </Form.Item>
  
            <Form.Item<FieldType>
              label="Phone"
              name="phone"
              rules={[{ required: true, message: "Phone kiriting" }]}
            >
              <Input />
            </Form.Item>
  
            <Form.Item<FieldType>
              label="BirthDay"
              name="birthDay"
              rules={[{ required: true, message: "BirthDay kiriting" }]}
            >
              <DatePicker className="w-full" format="YYYY-MM-DD" />
            </Form.Item>
  
            <Form.Item>
              <Button className="w-full" type="primary" htmlType="submit">
                {isEdit ? "Update" : "Create"}
              </Button>
            </Form.Item>
          </Form>
        </Modal>
  
        <Row gutter={[16, 16]} className="mt-6">
          {data.map((item) => (
            <Col key={item.id} span={12}>
              <Card title={`${item.fname} ${item.lname}`} >
                <p>Phone: {item.phone}</p>
                <p>Gender: {item.gender}</p>
                <p>BirthDay: {item.birthDay}</p>
                <div className="flex gap-2 mt-3">
                  <Popconfirm
                    title="Delete the student"
                    description="Are you sure to delete this student?"
                    onConfirm={() => handleDelete(item.id)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button danger>Delete</Button>
                  </Popconfirm>
                  <Button onClick={() => handleEdit(item)}>Update</Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    );
  };
  
  export default memo(Student);
  