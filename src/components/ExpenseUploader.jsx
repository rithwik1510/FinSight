import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, Check } from 'lucide-react';
import '../styles/ExpenseUploader.css';

const ExpenseUploader = ({ isOpen, onClose, onUpload }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv')) {
                setFile(droppedFile);
            } else {
                alert('Please upload a CSV file.');
            }
        }
    }, []);

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const processFile = () => {
        if (!file) return;
        setProcessing(true);

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            // Simulate processing delay for effect
            setTimeout(() => {
                onUpload(text);
                setProcessing(false);
                setFile(null);
                onClose();
            }, 1500);
        };
        reader.readAsText(file);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="uploader-overlay">
                    <motion.div
                        className="uploader-modal glass-panel"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                    >
                        <div className="uploader-header">
                            <h3>Upload Statement</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div
                            className={`drop-zone ${isDragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            {!file ? (
                                <>
                                    <div className="upload-icon-wrapper">
                                        <Upload size={32} />
                                    </div>
                                    <p className="upload-text">Drag & drop your CSV here</p>
                                    <p className="upload-subtext">or</p>
                                    <label className="browse-btn">
                                        Browse Files
                                        <input type="file" accept=".csv" onChange={handleFileInput} hidden />
                                    </label>
                                </>
                            ) : (
                                <div className="file-preview">
                                    <FileText size={40} className="file-icon" />
                                    <div className="file-info">
                                        <span className="file-name">{file.name}</span>
                                        <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
                                    </div>
                                    <button onClick={() => setFile(null)} className="remove-file-btn">
                                        <X size={16} />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="uploader-footer">
                            <button onClick={onClose} className="btn-text">Cancel</button>
                            <button
                                onClick={processFile}
                                disabled={!file || processing}
                                className={`btn-primary ${processing ? 'processing' : ''}`}
                            >
                                {processing ? 'Processing...' : 'Analyze Expenses'}
                                {!processing && <Check size={16} />}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ExpenseUploader;
