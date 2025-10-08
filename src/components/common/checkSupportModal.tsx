import images from '../../images/images';
import Image from "next/image";
import React, { useState } from "react";
import Modal from 'react-bootstrap/Modal';
import Carousel from 'react-bootstrap/Carousel';
import { useRouter } from 'next/router';
import Link from 'next/link';

interface SupportModalProps {
    show: boolean;
    handleClose: () => void;
}

const chunkArray = (array: any[], chunkSize: number) => {
    const results = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        results.push(array.slice(i, i + chunkSize));
    }
    return results;
};

const SupportModal: React.FC<SupportModalProps> = ({ show, handleClose }) => {
    const [count, setCount] = useState(1); // Default count is set to 1
     const [searchValue,setSearchValue]=useState<string>("");

    const devices = [
    "Xiaomi Redmi Note 14 Pro",
    "iPhone 14 Pro Max",
    "Samsung Galaxy S24",
    "Google Pixel 8 Pro",
    "iPhone XS",
  "iPhone XS Max",
  "iPhone XR",
  "iPhone 11",
  "iPhone 11 Pro",
  "iPhone 11 Pro Max",
  "iPhone SE (2020)",
  "iPhone 12 mini",
  "iPhone 16",
  "iPhone 16 Pro Max",
  "iPhone 12",
  "iPhone 12 Pro",
  "iPhone 12 Pro Max",
  "iPhone 13 mini",
  "iPhone 13",
  "iPhone 13 Pro",
  "iPhone 13 Pro Max",
  "iPhone SE (2022)",
  "iPhone 16 Plus",
  "iPhone 14",
  "iPhone 14 Plus",
  "iPhone 14 Pro",
  "iPhone 14 Pro Max",
  "iPhone 15",
  "iPhone 15 Plus",
  "iPhone 15 Pro",
  "iPhone 15 Pro Max",
  "iPhone 16 Pro",
   "iPad 1st generation",
  "iPad 2nd generation",
  "iPad 3rd generation",
  "iPad 4th generation",
  "iPad Air 3rd generation",
  "iPad Air 4th generation",
  "iPad Air 5th generation",
  "iPad Air 6th generation",
  "iPad Mini 5th generation",
  "iPad Mini 6th generation",
  "iPad Pro 12.9inch 3rd generation",
  "iPad Pro 12.9inch 4th generation",
  "iPad Pro 12.9inch 5th generation",
  "iPad Pro 12.9inch 6th generation",
  "iPad 7th generation",
  "iPad 8th generation",
  "iPad 9th generation",
  "iPad 10th generation",
   "Samsung Galaxy S23",
  "Samsung Galaxy S23+",
  "Samsung Galaxy S22",
  "Samsung Galaxy S22+",
  "Samsung Galaxy S22 Ultra",
  "Samsung Galaxy S21",
  "Samsung Galaxy S21+",
  "Samsung Galaxy S21 Ultra",
  "Samsung Galaxy S20",
  "Samsung Galaxy S20+",
  "Samsung Galaxy S2 Ultra", // likely meant to be S20 Ultra?
  "Samsung Galaxy S23FE",
  "Samsung Galaxy S23 Ultra",
  "Samsung Galaxy S24",
  "Samsung Galaxy S24 Plus",
  "Samsung Galaxy S24 Ultra",
  "Samsung Galaxy S24 FE",
  "Samsung Galaxy S25",
  "Samsung Galaxy S25+",
  "Samsung Galaxy S25 Ultra",
  "Samsung Galaxy S25 Edge",
  "Samsung Galaxy S25 Slim",
  "Samsung Galaxy Note 20",
  "Samsung Galaxy Note 20 Ultra",
  "Samsung Galaxy Fold",
  "Samsung Galaxy Fold 2",
  "Samsung Galaxy Fold 3",
  "Samsung Galaxy Fold 4",
  "Samsung Galaxy Z Fold2",
  "Samsung Galaxy Z Fold3",
  "Samsung Galaxy Z Fold4",
  "Samsung Galaxy Z Fold5 5G",
  "Samsung Galaxy Z Fold6",
  "Samsung Galaxy Flip 1",
  "Samsung Galaxy Flip 3",
  "Samsung Galaxy Flip 4",
  "Samsung Galaxy Flip4",
  "Samsung Galaxy Z Flip",
  "Samsung Galaxy Z Flip 5G",
  "Samsung Galaxy Z Flip5 5G",
  "Samsung Galaxy Z Flip 6",
  "Samsung Galaxy A54 5G",
  "Samsung Galaxy A55 5G",
  "Samsung Galaxy XCover 7",
  "Samsung Galaxy S20 Hybrid Dual SIM",
   "Google Pixel 2",
  "Google Pixel 2 XL",
  "Google Pixel 3",
  "Google Pixel 3 XL",
  "Google Pixel 3a",
  "Google Pixel 3a XL",
  "Google Pixel 4",
  "Google Pixel 4 XL",
  "Google Pixel 4a 5G",
  "Google Pixel 5",
  "Google Pixel 5a",
  "Google Pixel 6",
  "Google Pixel 6 Pro",
  "Google Pixel 6a",
  "Google Pixel 7",
  "Google Pixel 7 Pro",
  "Google Pixel 7a",
  "Google Pixel 8",
  "Google Pixel 8 Pro",
  "Google Pixel 8a",
  "Google Pixel 9",
  "Google Pixel 9 Pro",
  "Google Pixel 9 Pro XL",
  "Google Pixel 9 Pro Fold",
  "Google Pixel Fold",
   "Huawei P40",
  "Huawei P40 Pro",
  "Huawei P50 Pro",
  "Huawei Pura 70 Pro",
  "Huawei Mate 40 Pro",
  "Huawei Mate Xs 2",
  "Huawei Mate X2",
   "Oppo Find X3",
  "Oppo Find X3 Pro",
  "Oppo Find X5",
  "Oppo Find X5 Pro",
  "Oppo Find X8",
  "Oppo Find N2 Flip",
  "Oppo Find N3",
  "Oppo Find N3 Flip",
  "Oppo Reno 5A",
  "Oppo Reno 6 Pro 5G",
  "Oppo Reno6 Pro 5G", // Likely duplicate format
  "Oppo Reno 9A",
  "Oppo A55s 5G",
  "Sony Xperia 10 III Lite",
  "Sony Xperia 10 IV",
  "Sony Xperia 10 V",
  "Sony Xperia 10 VI",
  "Sony Xperia 1 IV",
  "Sony Xperia 1 V",
  "Sony Xperia 1 VI",
  "Sony Xperia 5 IV",
  "Sony Xperia 5 V",
  "Sony Xperia Ace III",
  "Xiaomi 12T Pro",
  "Xiaomi 13",
  "Xiaomi 13 Lite",
  "Xiaomi 13 Pro",
  "Xiaomi 13T",
  "Xiaomi 13T Pro",
  "Xiaomi 14",
  "Xiaomi 14 Pro",
  "Xiaomi 14T Pro",
  "Xiaomi 15",
  "Xiaomi 15 Pro",
  "Xiaomi 15 Ultra",
  "Xiaomi Blackshark 3",
  "Redmi Note 13 Pro 5G",
  "Redmi Note 13 Pro+",
  "Redmi Note 14 Pro",
  "Redmi Note 14 Pro+",
  "Xiaomi Redmi Note 11 Pro 5G (Japan only)",
  "Motorola Razr 2019",
  "Motorola Razr 5G",
  "Motorola Razr 2022",
  "Motorola Razr 40",
  "Motorola Razr 40 Ultra",
  "Motorola Razr+",
  "Motorola Edge 40",
  "Motorola Edge 2022",
  "Motorola Edge 2023",
  "Motorola Edge+ (2023)",
  "Motorola Edge 40 Pro",
  "Motorola Edge 40 Neo",
  "Motorola Edge 50 Pro",
  "Motorola Edge 50 Ultra",
  "Motorola Edge 50 Fusion",
  "Motorola Moto G Power 5G (2024)",
  "Motorola G52J 5G",
  "Motorola G52J 5G Ⅱ",
  "Motorola G53J 5G",
  "Motorola Moto G53",
  "Motorola Moto G54",
  "Moto G54 5G",
  "Motorola G84",
  "Motorola G34",
  "Motorola Moto G Stylus 5G"
    ];
    const [supportedDevices,setSupportedDevices] = useState<string[]>();
    const handleSearch =(value:any) =>{
        setSearchValue(value)
        if(value.trim() === ""){
            setSupportedDevices(devices);
        }else{
            const filteredDevices = devices?.filter((device:any) =>
                device?.toLowerCase()?.includes(value.toLowerCase())
            );
            setSupportedDevices(filteredDevices);
        }
    }
    return (
        <Modal
            show={show}
            onHide={handleClose}
            size="lg"
            aria-labelledby="example-modal-sizes-title-lg"
            className='buy-now-detail destinatiom-modal'
        >
            <Modal.Header closeButton>
                <h5 className="modal-title">{'Devices that support eSIMs'}</h5>
            </Modal.Header>
            <Modal.Body className='destination-modal-body'>
                <div className="enter-location m-0">
                    <img
                        src={images.Search.src}
                        style={{ height: "auto" }}
                        alt="search"
                    />
                    <input
                    type="text"
                    placeholder="Search"
                    onChange={(e) => handleSearch(e.target.value)}
                    value={searchValue}
                    />
                </div>
                <div className='devices-outer'>
                   <div className='device-category'>Smartphones</div>
                   {/* <div className='device-name'>Xiaomi</div> */}
                   <ul className="device-list m-0 p-0">
                    {supportedDevices?.length ? supportedDevices?.map((device, index) => (
                        <li key={index} className="mb-2">
                        <i className="fa-regular fa-circle-check me-1"></i> {device}
                        </li>
                    )): (
                        <li className="mb-2">
                            <i className="fa-regular fa-circle-check me-1"></i> Search any keyword
                        </li>
                    )}
                   </ul>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default React.memo(SupportModal);
