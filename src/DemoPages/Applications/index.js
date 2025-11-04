import React, { Fragment } from "react";
import { Routes, Route } from "react-router-dom";
import TemplatesList from "./TemplatesList";

// APPLICATIONS

import Mailbox from "./Mailbox/";
import Chat from "./Chat/";
import FaqSection from "./FaqSection/";

const Applications = () => (
  <Fragment>
    <Routes>
      <Route path="mailbox" element={<Mailbox />} />
      <Route path="chat" element={<Chat />} />
      <Route path="faq-section" element={<FaqSection />} />
      <Route path="templates" element={<TemplatesList />} />
    </Routes>
  </Fragment>
);

export default Applications;
