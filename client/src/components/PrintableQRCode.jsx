import React from 'react';
import QRCode from 'react-qr-code';

const PrintableQRCode = ({ cow, onClose }) => {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 print:bg-white print:p-0 print:static">
            <div className="bg-white p-8 rounded-2xl max-w-sm w-full text-center print:shadow-none print:w-full print:max-w-none">
                <div className="print:hidden flex justify-end mb-4">
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">Close</button>
                </div>

                <div className="border-4 border-dark p-4 inline-block rounded-xl mb-4">
                    <QRCode value={`${window.location.origin}/cows/${cow.tagId}`} size={200} />
                </div>

                <h2 className="text-2xl font-bold text-dark mb-1">{cow.name}</h2>
                <p className="text-xl font-mono text-gray-600 mb-6">ID: {cow.tagId}</p>

                <button
                    onClick={handlePrint}
                    className="print:hidden w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-secondary transition-colors"
                >
                    Print QR Code
                </button>

                <div className="hidden print:block text-sm text-gray-500 mt-8">
                    Scan to view full profile and medical history.
                </div>
            </div>
        </div>
    );
};

export default PrintableQRCode;
