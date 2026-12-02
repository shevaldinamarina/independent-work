import { render, screen, fireEvent } from '@testing-library/react';
import { LoginForm } from '../src/components/LoginForm';
import { describe, it, expect } from 'vitest';

describe('LoginForm Component', () => {
    it('renders correctly and handles input', () => {
        render(<LoginForm />);
        const emailInput = screen.getByPlaceholderText('Email or phone');
        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        expect(emailInput).toHaveValue('test@example.com');
    });
});
