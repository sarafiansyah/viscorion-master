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
                ? dayjs(gearLastChanged).format("YYYY-MM-DD")
                : null,
            gearNextChange: gearLastChanged
                ? {
                      date: dayjs(gearLastChanged)
                          .add(12, "month")
                          .format("YYYY-MM-DD"),
                      km: currentKm + 9000,
                  }
                : null,
        };

        const newRecord = {
            oilBrand,
            modelName,
            viscosity,
            lastChanged: dayjs(lastChanged).format("YYYY-MM-DD"),
            currentKm,
            mesinNextChange: {
                date: mesinNextChangeDate.format("YYYY-MM-DD"),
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
                    backgroundImage:
                        "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.8)), url('/images/bg/bg-01.jpg')",

                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#fff",
                    textAlign: "center",
                }}
            >
                <div>
                    <Title
                        style={{
                            color: "#fff",
                            fontSize: isMobile ? "2rem" : "3rem",
                            transition: "font-size 0.3s ease",
                        }}
                    >
                        Welcome to Oil Change Tracker
                    </Title>
                    <Text style={{ color: "#ddd", fontSize: "1.2rem" }}>
                        Scroll down to start managing your oil records 🚀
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
                            <Title level={5}>🛠 Engine Oil</Title>
                            <Form.Item
                                label="Engine Oil Brand"
                                name="oilBrand"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Please select engine oil brand!",
                                    },
                                ]}
                            >
                                <Select placeholder="Select a brand">
                                    <Option value="Motul">Motul</Option>
                                    <Option value="Castrol">Castrol</Option>
                                    <Option value="Shell">Shell</Option>
                                    <Option value="Repsol">Repsol</Option>
                                    <Option value="Yamalube">Yamalube</Option>
                                    <Option value="Liqui Moly">
                                        Liqui Moly
                                    </Option>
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
                            <Title level={5}>⚙️ Gear Oil</Title>
                            <Form.Item>
                                <Checkbox
                                    checked={includeGear}
                                    onChange={(e) =>
                                        setIncludeGear(e.target.checked)
                                    }
                                >
                                    Track Gear Oil
                                </Checkbox>
                            </Form.Item>
                            <Form.Item
                                label="Gear Oil Brand"
                                name="gearOilBrand"
                            >
                                <Select
                                    placeholder="Select a brand"
                                    disabled={!includeGear}
                                >
                                    <Option value="Motul">Motul</Option>
                                    <Option value="Castrol">Castrol</Option>
                                    <Option value="Shell">Shell</Option>
                                    <Option value="Yamalube">Yamalube</Option>
                                    <Option value="Federal">Federal</Option>
                                    <Option value="Pertamina">Pertamina</Option>
                                </Select>
                            </Form.Item>
                            <Form.Item label="Gear Oil Model" name="gearModel">
                                <Input
                                    placeholder="e.g. Gear Oil EP"
                                    disabled={!includeGear}
                                />
                            </Form.Item>
                            <Form.Item
                                label="Gear Oil Viscosity"
                                name="gearViscosity"
                            >
                                <Input
                                    placeholder="e.g. 80W-90"
                                    disabled={!includeGear}
                                />
                            </Form.Item>
                            <Form.Item
                                label="Gear Oil Last Changed"
                                name="gearLastChanged"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    disabled={!includeGear}
                                />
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
                            icon={<DownloadOutlined />}
                            onClick={handleDownload}
                            style={{ marginRight: 10 }}
                        >
                            Download
                        </Button>
                        <Upload
                            beforeUpload={handleUpload}
                            showUploadList={false}
                            style={{ marginRight: 10 }}
                        >
                            <Button icon={<UploadOutlined />}>Upload</Button>
                        </Upload>
                        <Button
                            danger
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

                {/* Record Card */}
                {record && (
                    <Card
                        title="Saved Oil Change Record"
                        style={{ marginTop: 30 }}
                    >
                        <Text strong>🛠 Engine Oil</Text> <br />
                        <Text strong>Brand:</Text> {record.oilBrand} <br />
                        <Text strong>Model:</Text> {record.modelName} <br />
                        <Text strong>Viscosity:</Text> {record.viscosity} <br />
                        <Text strong>Last Changed:</Text> {record.lastChanged}{" "}
                        <br />
                        <Text strong>Current KM:</Text> {record.currentKm}{" "}
                        <br />
                        <Text strong>Next Change:</Text>{" "}
                        <span style={{ color: "red" }}>
                            {record.mesinNextChange.date} or{" "}
                            {record.mesinNextChange.km} KM
                        </span>
                        <br />
                        {record.gear && (
                            <>
                                <br />
                                <Text strong>⚙️ Gear Oil</Text> <br />
                                <Text strong>Brand:</Text>{" "}
                                {record.gear.gearOilBrand} <br />
                                <Text strong>Model:</Text>{" "}
                                {record.gear.gearModel} <br />
                                <Text strong>Viscosity:</Text>{" "}
                                {record.gear.gearViscosity} <br />
                                <Text strong>Last Changed:</Text>{" "}
                                {record.gear.gearLastChanged} <br />
                                {record.gear.gearNextChange && (
                                    <>
                                        <Text strong>Next Change:</Text>{" "}
                                        <span style={{ color: "red" }}>
                                            {record.gear.gearNextChange.date} or{" "}
                                            {record.gear.gearNextChange.km} KM
                                        </span>
                                    </>
                                )}
                            </>
                        )}
                    </Card>
                )}
            </section>
        </AppLayout>
    );
}
