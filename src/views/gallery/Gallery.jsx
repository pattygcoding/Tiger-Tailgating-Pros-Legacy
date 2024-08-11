"use client";

import React from "react";
import { Container, Col, Carousel } from "react-bootstrap";
import { PageTitle } from "@/components/page-title";
import image from '@/config/image.json';
import t from '@/config/text.json';
import "./Gallery.css";

const Gallery = () => {
    const images = Object.values(image.gallery);

    return (
        <Container className="Gallery-header">
                <Col>
                    <PageTitle title={t.gallery.title} />
                    <div className="carousel-wrapper order-1 order-lg-2 h-100 sec_sp">
                        <Carousel>
                            {Object.keys(images).map((key, index) => (
                                <Carousel.Item key={index}>
                                    <img
                                        className="d-block w-100"
                                        src={images[key]}
                                        alt={`Slide ${index + 1}`}
                                    />
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </div>
                </Col>
            </Container>
    );
};

export default Gallery;
