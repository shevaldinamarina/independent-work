import React, { useState } from 'react';

export const LoginForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email === 'test@example.com' && password === 'password123') {
            alert('Успешный вход!');
        } else {
            alert('Неверные данные');
        }
    };

    return (
        <section className="login-section">
            <h1>Sign in</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <input 
                        type="text" 
                        placeholder="Email or phone" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="input-group">
                    <input 
                        type={showPassword ? 'text' : 'password'} 
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? 'hide' : 'show'}
                    </button>
                </div>
                <button type="submit" className="submit-btn">Sign in</button>
            </form>
        </section>
    );
};
