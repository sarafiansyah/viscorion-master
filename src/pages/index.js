import AppLayout from "../components/Layout";
import {
  Typography,
  Form,
  Input,
  DatePicker,
  Button,
  Select,
  Card,
  Checkbox,
  InputNumber,
  Row,
  Col,
  Upload,
} from "antd";
import { UploadOutlined, DownloadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useState, useEffect } from "react";

const { Title, Text } = Typography;
const { Option } = Select;

export default function DashboardPage() {
  const [form] = Form.useForm();
  const [record, setRecord] = useState(null);
  const [includeGear, setIncludeGear] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    // Set initial value
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleFinish = (values) => {
    const {
      oilBrand,
      modelName,
      viscosity,
      lastChanged,
      currentKm,
      gearOilBrand,
      gearModel,
      gearViscosity,
      gearLastChanged,
    } = values;

    // Engine oil recommendation
    const mesinNextChangeDate = dayjs(lastChanged).add(3, "month");
    const mesinNextKm = currentKm + 2500;

    // Gear oil recommendation
    let gearRecord = {
      gearOilBrand,
      gearModel,
      gearViscosity,
      gearLastChanged: gearLastChanged
        ? dayjs(gearLastChanged).format("DD MMMM YYYY") // e.g. 05/Oct/2025
        : null,
      gearNextChange: gearLastChanged
        ? {
            date: dayjs(gearLastChanged)
              .add(12, "month")
              .format("DD MMMM YYYY"),
            km: currentKm + 9000,
          }
        : null,
    };

    const newRecord = {
      oilBrand,
      modelName,
      viscosity,
      lastChanged: dayjs(lastChanged).format("DD MMMM YYYY"),
      currentKm,
      mesinNextChange: {
        date: mesinNextChangeDate.format("DD MMMM YYYY"),
        km: mesinNextKm,
      },
      gear: includeGear ? gearRecord : null,
    };

    setRecord(newRecord);
  };

  // Download JSON
  const handleDownload = () => {
    if (!record) return;
    const blob = new Blob([JSON.stringify(record, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "oil-record.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Upload JSON
  const handleUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = JSON.parse(e.target.result);

      if (data.gear) setIncludeGear(true);

      form.setFieldsValue({
        oilBrand: data.oilBrand,
        modelName: data.modelName,
        viscosity: data.viscosity,
        lastChanged: data.lastChanged ? dayjs(data.lastChanged) : null,
        currentKm: data.currentKm,
        gearOilBrand: data.gear?.gearOilBrand,
        gearModel: data.gear?.gearModel,
        gearViscosity: data.gear?.gearViscosity,
        gearLastChanged: data.gear?.gearLastChanged
          ? dayjs(data.gear.gearLastChanged)
          : null,
      });

      setRecord(data);
    };
    reader.readAsText(file);
    return false;
  };

  return (
    <AppLayout>
      {/* Hero Section with Background Image */}
      <section
        style={{
          height: "100vh",
          backgroundImage: isMobile
            ? "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url('/images/bg/bg-01.jpg')"
            : "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url('/images/bg/bg-03.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Title
            level={1}
            style={{
              color: "#fff",
              fontSize: isMobile ? 60 : 80,
              lineHeight: 1, // tighter line-height
              margin: 0, // remove default top/bottom margin
              padding: 0,
            }}
          >
            Viscorion
          </Title>

          <Text
            style={{
              color: "#ddd",
              fontSize: isMobile ? 14 : 20,
              marginLeft: isMobile ? 4 : -4, // manually pull closer
              marginTop: isMobile ? -4 : -4, // manually pull closer
              lineHeight: 1.2, // adjust for subtitle readability
              display: "block", // ensure it behaves like a block under the title
            }}
          >
            Motorcycle Lubricant Monitoring System
          </Text>
        </div>
      </section>

      {/* Form Section */}
      <section
        id="oil-record"
        style={{ padding: "50px 20px", background: "#f5f5f5" }}
      >
        <Title level={4}>Oil Change Record</Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          style={{
            marginTop: 20,
            background: "#fff",
            padding: 20,
            borderRadius: 8,
          }}
        >
          <Row gutter={24}>
            {/* Engine Oil */}
            <Col xs={24} sm={24} md={12}>
              <Row justify="space-between" align="middle">
                <Col>
                  <Title level={5}>Engine Oil</Title>
                </Col>
                <Col>
                  <Upload beforeUpload={handleUpload} showUploadList={false}>
                    <Button icon={<UploadOutlined />}>Upload</Button>
                  </Upload>
                </Col>
              </Row>
              <Form.Item
                label="Engine Oil Brand"
                name="oilBrand"
                rules={[
                  {
                    required: true,
                    message: "Please select engine oil brand!",
                  },
                ]}
              >
                <Select placeholder="Select a brand">
                  <Option value="Motul">Motul</Option>
                  <Option value="Castrol">Castrol</Option>
                  <Option value="Shell">Shell</Option>
                  <Option value="Repsol">Repsol</Option>
                  <Option value="Yamalube">Yamalube</Option>
                  <Option value="Liqui Moly">Liqui Moly</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="Engine Model"
                name="modelName"
                rules={[
                  {
                    required: true,
                    message: "Please enter model name!",
                  },
                ]}
              >
                <Input placeholder="e.g. 7100, Power1" />
              </Form.Item>
              <Form.Item
                label="Engine Oil Viscosity"
                name="viscosity"
                rules={[
                  {
                    required: true,
                    message: "Please enter viscosity!",
                  },
                ]}
              >
                <Input placeholder="e.g. 10W-40" />
              </Form.Item>
              <Form.Item
                label="Engine Oil Last Changed"
                name="lastChanged"
                rules={[
                  {
                    required: true,
                    message: "Please select a date!",
                  },
                ]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item
                label="Current KM"
                name="currentKm"
                rules={[
                  {
                    required: true,
                    message: "Please enter KM!",
                  },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  placeholder="e.g. 15000"
                />
              </Form.Item>
            </Col>

            {/* Gear Oil */}
            <Col xs={24} sm={24} md={12}>
              <Title level={5}>Gear Oil</Title>
              <Form.Item>
                <Checkbox
                  checked={includeGear}
                  onChange={(e) => setIncludeGear(e.target.checked)}
                >
                  Track Gear Oil
                </Checkbox>
              </Form.Item>
              <Form.Item label="Gear Oil Brand" name="gearOilBrand">
                <Select placeholder="Select a brand" disabled={!includeGear}>
                  <Option value="Motul">Motul</Option>
                  <Option value="Castrol">Castrol</Option>
                  <Option value="Shell">Shell</Option>
                  <Option value="Yamalube">Yamalube</Option>
                  <Option value="Federal">Federal</Option>
                  <Option value="Pertamina">Pertamina</Option>
                </Select>
              </Form.Item>
              <Form.Item label="Gear Oil Model" name="gearModel">
                <Input placeholder="e.g. Gear Oil EP" disabled={!includeGear} />
              </Form.Item>
              <Form.Item label="Gear Oil Viscosity" name="gearViscosity">
                <Input placeholder="e.g. 80W-90" disabled={!includeGear} />
              </Form.Item>
              <Form.Item label="Gear Oil Last Changed" name="gearLastChanged">
                <DatePicker style={{ width: "100%" }} disabled={!includeGear} />
              </Form.Item>
            </Col>
          </Row>

          {/* Buttons */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{ marginRight: 10 }}
            >
              Summarize
            </Button>
            <Button
              danger
              style={{ marginRight: 10 }}
              onClick={() => {
                form.resetFields();
                setRecord(null);
                setIncludeGear(false);
              }}
            >
              Reset
            </Button>
          </Form.Item>
        </Form>

        {record && (
          <Card
            style={{
              marginTop: 30,
              borderRadius: 16,
              overflow: "hidden",
              position: "relative",
              color: "#fff",
              boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
              background: "linear-gradient(135deg, #FF7E5F, #FEB47B)",
              padding: "0px 0px",
            }}
            bodyStyle={{ position: "relative", zIndex: 2 }}
          >
            {/* Background Logo */}
            <img
              src="https://upload.wikimedia.org/wikipedia/id/thumb/e/e8/Shell_logo.svg/1200px-Shell_logo.svg.png"
              alt="Oil Brand Logo"
              style={{
                position: "absolute",
                top: "50%",
                left: "25%",
                transform: "translateY(-50%)",
                opacity: 0.05,
                width: "200px",
                height: "auto",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />

            {/* Engine Oil Section */}
            <Row
              justify="space-between"
              align="middle"
              style={{ marginBottom: 12 }}
            >
              <Col>
                <Title level={5} style={{ margin: 0 }}>
                  Engine Oil
                </Title>
              </Col>
              <Col>
                <Button
                  type="primary"
                  size="small"
                  icon={<DownloadOutlined />}
                  onClick={handleDownload}
                />
              </Col>
            </Row>

            <div style={{ lineHeight: 1.5, marginBottom: 16 }}>
              <Text>
                <b>Brand:</b> {record.oilBrand}
              </Text>
              <br />
              <Text>
                <b>Model:</b> {record.modelName}
              </Text>
              <br />
              <Text>
                <b>Viscosity:</b> {record.viscosity}
              </Text>
              <br />
              <Text>
                <b>Last Changed:</b> {record.lastChanged}
              </Text>
              <br />
              <Text>
                <b>Next Change:</b>{" "}
                <span style={{ color: "#ff0000ff" }}>
                  {record.mesinNextChange.date} or {record.mesinNextChange.km}{" "}
                  KM
                </span>
              </Text>
            </div>

            {/* Gear Oil Section */}
            {record.gear && (
              <>
                <Title level={5} style={{ marginBottom: 8 }}>
                  Gear Oil
                </Title>
                <div style={{ lineHeight: 1.5 }}>
                  <Text>
                    <b>Brand:</b> {record.gear.gearOilBrand}
                  </Text>
                  <br />
                  <Text>
                    <b>Model:</b> {record.gear.gearModel}
                  </Text>
                  <br />
                  <Text>
                    <b>Viscosity:</b> {record.gear.gearViscosity}
                  </Text>
                  <br />
                  <Text>
                    <b>Last Changed:</b> {record.gear.gearLastChanged}
                  </Text>
                  <br />
                  {record.gear.gearNextChange && (
                    <Text>
                      <b>Next Change:</b>{" "}
                      <span style={{ color: "#ff0000ff" }}>
                        {record.gear.gearNextChange.date} or{" "}
                        {record.gear.gearNextChange.km} KM
                      </span>
                    </Text>
                  )}
                </div>
              </>
            )}
          </Card>
        )}
      </section>
    </AppLayout>
  );
}
