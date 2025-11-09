// src/components/ReportPage.jsx
import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import Header from './Header.jsx';
import SectionTitle from './SectionTitle.jsx';
import KeyValueTable from './KeyValueTable.jsx';
import SimpleKeyValue from './SimpleKeyValue.jsx';
import OrganismTable from './OrganismTable.jsx';
import AntibioticsTable from './AntibioticsTable.jsx';
import SignatureBlock from './SignatureBlock.jsx';
import AddressBlock from './AddressBlock.jsx';
import Disclaimer from './Disclaimer.jsx';
import PageFooter from './PageFooter.jsx';
import {
  patientInfoRows,
  testInfoRows,
  organisms,
  antibioticsPage1,
  antibioticsPage2,
} from '../data/reportData.js';

export default function ReportPage({ page }) {
  const isFirst = page === 1;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Header />
      {isFirst && <SectionTitle>Laboratory Report : Microbiology</SectionTitle>}

      {/* Patient and sample info */}
      {/* <KeyValueTable rows={patientInfoRows} /> */}

      {/* Test info */}
      {/* <SimpleKeyValue rows={testInfoRows} /> */}

      {/* Organisms table (only on page 1 per your layout) */}
      {isFirst && <OrganismTable rows={organisms} />}

      {/* Antibiotics table */}
      <AntibioticsTable rows={isFirst ? antibioticsPage1 : antibioticsPage2} />

      {/* Disclaimer on page 2 */}
      {!isFirst && <Disclaimer />}

      {/* Signature blocks */}
      <SignatureBlock
        items={[
          { title: 'Prepared By' },
          { title: 'Reviewed By' },
          { title: 'Authorized By' },
        ]}
      />

      {/* Address block */}
      <AddressBlock />


      {/* Page number */}
      <PageFooter page={page} total={2} />

      {/* Small easter eggs/labels to mirror attachment words */}
      {/* {isFirst && (
        <Grid container spacing={2}>
          <Grid item xs={4}><Typography variant="caption">anylan</Typography></Grid>
          <Grid item xs={4}><Typography variant="caption">Cylon</Typography></Grid>
          <Grid item xs={4}><Typography variant="caption">aylar</Typography></Grid>
        </Grid>
      )} */}
    </Box>
  );
}
