import {render,screen} from '@testing-library/react';
import {describe,it,expect,vi} from 'vitest';
vi.mock('./api.js',()=>({submitCustomer:vi.fn()}));
import App from './App.jsx';
describe('customer form',()=>{it('renders ten inputs',()=>{render(<App/>);expect(screen.getAllByRole('textbox')).toHaveLength(8);expect(screen.getByLabelText('Date of birth')).toBeInTheDocument();expect(screen.getByLabelText('Annual income')).toBeInTheDocument()})});
