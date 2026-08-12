import { useState } from "react";
import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import ProjectCard from "./ProjectCard";

import toolhaus_img from "../assets/img/toolhaus_img.jpeg";
import sii_comparacion_factura from "../assets/img/sii_comparacion_factura.png";
import nomina_chilena_img from "../assets/img/nomina_chilena.png";

import spotify_convert_img from "../assets/img/spotify_convert.png";
import projImg3 from "../assets/img/project-img3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";

export const Projects = () => {
    const [projectDescription, setProjectDescription] = useState(
        "Proyectos Web: desarrollo de aplicaciones e integraciones con APIs."
    );

    const projects = [
        {
            id: 1,
            title: "Spotify Converter",
            description: "Conversor de playlists de Spotify a YouTube",
            imgUrl: spotify_convert_img,
            category: "web",
            slug: "spotify_convert",
        },
        {
            id: 2,
            title: "ToolHaus",
            description: "Control de préstamo y mantenimiento de herramientas",
            imgUrl: toolhaus_img,
            category: "erp",
            slug: "toolhaus",
        },
        {
            id: 3,
            title: "SII Comparación factura",
            description: "Comparación de facturas entre Odoo y el SII",
            imgUrl: sii_comparacion_factura,
            category: "erp",
            slug: "sii_comparacion_factura",
        },
        {
            id: 4,
            title: "Nomina Chilena",
            description: "Sistema de gestión de nómina para empleados",
            imgUrl: nomina_chilena_img,
            category: "erp",
            slug: "nomina_chilena",
        },
        {
            id: 5,
            title: "Pet Cholito",
            description: "Aplicación de adopción de mascotas",
            imgUrl: projImg3,
            category: "mobile",
            slug: "pet_cholito",
        },
    ];

    const handleTabSelect = (eventKey) => {
        switch (eventKey) {
        case "web":
            setProjectDescription(
            "Proyectos Web: desarrollo de aplicaciones e integraciones con APIs."
            );
            break;
        case "erp":
            setProjectDescription(
            "Proyectos Odoo: soluciones para gestión empresarial y normativa chilena."
            );
            break;
        case "mobile":
            setProjectDescription(
            "Proyectos Móviles: Creación de aplicaciones móviles con React Native, optimizando la experiencia de usuario."
            );
            break;
        default:
            setProjectDescription(
            "Proyectos Web: desarrollo de aplicaciones e integraciones con APIs."
            );
            break;
        }
    };

    return (
        <section className="project" id="projects">
            <Container>
                <Row>
                    <Col>
                        <h2>Proyectos</h2>
                        <p>{projectDescription}</p>
                        <Tab.Container
                            id="projects-tabs"
                            defaultActiveKey="web"
                            onSelect={handleTabSelect}
                        >
                            <Nav
                                variant="pills"
                                className="nav-pills mb-5 justify-content-center align-items-center"
                                id="pills-tab"
                            >
                                <Nav.Item>
                                    <Nav.Link eventKey="web">Proyectos Web</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="erp">Proyectos Odoo</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="mobile">Proyectos Móviles</Nav.Link>
                                </Nav.Item>
                            </Nav>
                            <Tab.Content id="slideInUp">
                                {["web", "erp", "mobile"].map((category) => (
                                    <Tab.Pane
                                    eventKey={category}
                                    key={category}
                                    >
                                    <Row>
                                        {projects
                                        .filter((project) => project.category === category)
                                        .map((project) => (
                                            <ProjectCard key={project.id} {...project} />
                                        ))}
                                    </Row>
                                    </Tab.Pane>
                                )
                                )}
                            </Tab.Content>
                        </Tab.Container>
                    </Col>
                </Row>
            </Container>
            <img className="background-image-right" src={colorSharp2} alt=""></img>
        </section>
    );
};
