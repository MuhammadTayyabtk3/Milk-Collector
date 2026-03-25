/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AddEntry } from './pages/AddEntry';
import { Records } from './pages/Records';
import { Payment } from './pages/Payment';
import { Houses } from './pages/Houses';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add" element={<AddEntry />} />
          <Route path="records" element={<Records />} />
          <Route path="payment" element={<Payment />} />
          <Route path="houses" element={<Houses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
