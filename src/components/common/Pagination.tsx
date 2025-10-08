import React from 'react';

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, lastPage, onPageChange }) => {
    const handlePageChange = (page: number) => {
        if (page > 0 && page <= lastPage) {
            onPageChange(page);
        }
    };

    return (
        <div className="pagination">
            <button 
                onClick={() => handlePageChange(1)} 
                disabled={currentPage === 1}
            >
                First
            </button>
            <button 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
            >
                Previous
            </button>
            <span>Page {currentPage} of {lastPage}</span>
            {Array.from({ length: lastPage }, (_, index) => (
                <button 
                    key={index + 1} 
                    onClick={() => handlePageChange(index + 1)} 
                    disabled={currentPage === index + 1}
                >
                    {index + 1}
                </button>
            ))}
            <button 
                onClick={() => handlePageChange(currentPage + 1)} 
                disabled={currentPage === lastPage}
            >
                Next
            </button>
            <button 
                onClick={() => handlePageChange(lastPage)} 
                disabled={currentPage === lastPage}
            >
                Last
            </button>
        </div>
    );
};

export default Pagination;
