import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import CardBox from '../CardBox';
import RoadMapItem from './RoadMapItem';
const mediaList = [
    {
        id: 1,
        postion: 0,
        image: 'https://wieldy.g-axon.work/assets/images/dashboard/hotal1.jpg',
        image2: 'https://wieldy.g-axon.work/assets/images/widget/slide-sm1.jpg',
        title: 'Xin chào 1',
        desc: 'Mô tả',
    },
    {
        id: 2,
        postion: 0,
        image: 'https://wieldy.g-axon.work/assets/images/dashboard/hotal2.jpg',
        image2: 'https://wieldy.g-axon.work/assets/images/widget/slide-sm2.jpg',
        title: 'Xin chào 2',
        desc: 'Mô tả',
    },
    {
        id: 3,
        postion: 0,
        image: 'https://via.placeholder.com/575x372',
        image2: 'https://via.placeholder.com/80x80',
        title: 'Xin chào 3',
        desc: 'Mô tả',
    },
];
const settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    marginLeft: 10,
    marginRight: 10,
    slidesToShow: 1,
    slidesToScroll: 1,
};
const RoadMap = () => {
    return (
        <CardBox styleName="gx-card-full">
            <Slider className="gx-slick-slider" {...settings}>
                {mediaList.map((media, index) => (
                    <RoadMapItem key={index} data={media} />
                ))}
            </Slider>
        </CardBox>
    );
};

export default RoadMap;
