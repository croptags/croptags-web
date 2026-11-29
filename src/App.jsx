import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Landing } from "@/pages/landing/Landing";
import { TreeDetail } from "@/pages/tree-detail/TreeDetail";
import { Changelog } from "@/pages/changelog/Changelog";
import { FruitDetail } from "@/pages/fruit-detail/FruitDetail";
import { FruitDetailPreview } from "@/pages/fruit-detail/FruitDetailPreview";
import { I18nProvider } from "@/i18n/i18n";

function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/trees/:id" element={<TreeDetail />} />
          <Route path="/fruits/preview" element={<FruitDetailPreview />} />
          <Route path="/fruits/:id" element={<FruitDetail />} />
          <Route path="/changelog" element={<Changelog />} />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  );
}

export default App;
