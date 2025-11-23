import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    ...props
}) => {
    const Component = props.href ? motion.a : motion.button;

    return (
        <Component
            className={`btn btn-${variant} btn-${size} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Button;
