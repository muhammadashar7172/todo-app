import { useState, useEffect } from 'react'
import { Form, Input, Button, DatePicker, Select, Radio, Switch, message } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import dayjs from 'dayjs'
import { createTodo, updateTodo } from '../../../config/api'

const { TextArea } = Input

const Add = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const editTodo = location.state?.editTodo

  const [imagePreview, setImagePreview] = useState(() => editTodo?.image || "")

  useEffect(() => {
    if (editTodo) {
      form.setFieldsValue({
        title: editTodo.title,
        description: editTodo.description,
        dueDate: editTodo.dueDate ? dayjs(editTodo.dueDate) : null,
        priority: editTodo.priority || "medium",
        visibility: editTodo.visibility || "private",
        completed: editTodo.completed || false,
      })
    }
  }, [editTodo, form])

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      message.warning("Image too large! Max 2MB")
      e.target.value = ""
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImagePreview(ev.target.result)
      form.setFieldsValue({ _imageBase64: ev.target.result })
    }
    reader.readAsDataURL(file)
  }

  const onFinish = async (values) => {
    const token = localStorage.getItem('todo_token')
    if (!token) {
      message.error("Please login first")
      navigate("/auth/login")
      return
    }

    setLoading(true)
    try {
      const payload = {
        title: values.title,
        description: values.description || "",
        dueDate: values.dueDate ? values.dueDate.toISOString() : null,
        priority: values.priority || "medium",
        visibility: values.visibility || "private",
        completed: values.completed || false,
        image: imagePreview || "",
      }

      if (editTodo) {
        await updateTodo(editTodo._id || editTodo.id, payload)
        message.success("Todo updated successfully")
      } else {
        await createTodo(payload)
        message.success("Todo added successfully")
      }

      form.resetFields()
      setImagePreview("")
      navigate("/todos")
    } catch (err) {
      message.error(err.response?.data?.message || "Failed to save todo")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="home-page" style={{ padding: 'clamp(16px, 4vw, 48px) 16px' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6">
          <h2 className="mb-4" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>{editTodo ? "Edit Todo" : "Add New Todo"}</h2>
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item label="Title" name="title" rules={[{ required: true, message: "Enter a title" }]}>
              <Input size="large" placeholder="Todo title" />
            </Form.Item>
            <Form.Item label="Description" name="description">
              <TextArea rows={3} placeholder="Description (optional)" />
            </Form.Item>
            <Form.Item label="Due Date" name="dueDate">
              <DatePicker style={{ width: "100%" }} size="large" disabledDate={(current) => current && current > dayjs().endOf("day")} />
            </Form.Item>
            <Form.Item label="Priority" name="priority" initialValue="medium">
              <Select size="large">
                <Select.Option value="low">Low</Select.Option>
                <Select.Option value="medium">Medium</Select.Option>
                <Select.Option value="high">High</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item label="Visibility" name="visibility" initialValue="private">
              <Radio.Group>
                <Radio value="private">Private</Radio>
                <Radio value="public">Public</Radio>
              </Radio.Group>
            </Form.Item>
            <Form.Item label="Status" name="completed" valuePropName="checked" initialValue={false}>
              <Switch checkedChildren="Complete" unCheckedChildren="Incomplete" />
            </Form.Item>
            <div className="mb-3">
              <label className="ant-form-item-label mb-1">Image</label>
              <input type="file" accept="image/*" onChange={handleImageSelect} className="form-control" style={{ background: "#fff", border: "1px solid #d9d9d9", padding: "4px 12px", borderRadius: "6px", width: "100%" }} />
              {imagePreview && (
                <div className="mt-2 d-flex align-items-center gap-2">
                  <img src={imagePreview} alt="preview" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 6 }} />
                  <small className="text-muted">Image selected</small>
                </div>
              )}
            </div>
            <Button type="primary" htmlType="submit" loading={loading} size="large" block>
              {editTodo ? "Update Todo" : "Add Todo"}
            </Button>
          </Form>
        </div>
      </div>
    </main>
  )
}

export default Add
