import { useEffect, useState } from "react";
import { Layout, Menu } from "antd";
import { HomeOutlined, SettingOutlined } from "@ant-design/icons";
import Image from "next/image";

const { Header, Sider, Content, Footer } = Layout;

export default function AppLayout({ children }) {
    const [showHeader, setShowHeader] = useState(false);

    useEffect(() => {
        const target = document.getElementById("oil-record");
        if (!target) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setShowHeader(entry.isIntersecting);
                });
            },
            { threshold: 0.2 }
        );

        observer.observe(target);

        return () => {
            if (target) observer.unobserve(target);
        };
    }, []);

    return (
        <Layout style={{ minHeight: "100vh" }}>
            {/* Sidebar */}
            <Sider breakpoint="lg" collapsedWidth="0">
                <div
                    style={{
                        height: 64,
                        margin: 16,
                        background: "rgba(255, 255, 255, 0.2)",
                        borderRadius: 8,
                    }}
                />
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={["1"]}
                    items={[
                        { key: "1", icon: <HomeOutlined />, label: "Home" },
                        {
                            key: "2",
                            icon: <SettingOutlined />,
                            label: "Settings",
                        },
                    ]}
                />
            </Sider>

            {/* Main Layout */}
            <Layout>
                {/* Header (always mounted, but animated) */}
                <Header
                    style={{
                        background: "#fff",
                        padding: "0 20px",
                        display: "flex",
                        alignItems: "center",
                        position: "fixed",
                        top: 0,
                        left: 0,
                        right: 0, // <-- makes it span full width
                        width: "100%", // <-- ensure full width
                        zIndex: 1000,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                        transition: "all 0.4s ease",
                        opacity: showHeader ? 1 : 0,
                        transform: showHeader
                            ? "translateY(0)"
                            : "translateY(-100%)",
                        pointerEvents: showHeader ? "auto" : "none",
                    }}
                >
                    <Image
                        src="/images/logo/viscorion-logo01.svg"
                        alt="My Dashboard Logo"
                        width={160}
                        height={50}
                        priority
                    />
                </Header>

                {/* Content */}
                <Content style={{ background: "#fff" }}>{children}</Content>

                {/* Footer */}
                <Footer style={{ textAlign: "center" }}>
                    © {new Date().getFullYear()} Viscorion Control Indonesia .
                    All Rights Reserved
                </Footer>
            </Layout>
        </Layout>
    );
}
