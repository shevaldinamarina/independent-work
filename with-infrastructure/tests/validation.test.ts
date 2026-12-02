import { validateEmail, validatePassword } from '../src/script';

describe('Валидация формы', () => {
    test('Корректный email', () => {
        expect(validateEmail('test@example.com')).toBe(true);
    });
    test('Некорректный email', () => {
        expect(validateEmail('test')).toBe(false);
    });
});
