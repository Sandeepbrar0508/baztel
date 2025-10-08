import React from 'react';
import { UserComponent } from '@/types/userComponent';
import { useCallback, useEffect, useState } from "react";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Col, Row } from 'react-bootstrap';
import Image from 'next/image';
import images from '@/images/images';
import  TopUpCard  from './_components/TopUpCard';

const Index: UserComponent = () => {

    const [searchTerm, setSearchTerm] = useState<string>("");

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent d-flex justify-content-between mt-2 flex-wrap gap-2">
                        <h3 className="card-title header-content">Top Up eSIM</h3>
                        <input
                            type='search'
                            placeholder='Search'
                            className='form-control search-input'
                            // style={{ width: "250px", border: "none !important" }}
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </div>
                    <div className="card-body table-tabbing p-sm-4">
                    <TopUpCard searchTerm={searchTerm}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Set the custom property
Index.useUserLayout = true;

export default Index;
