import { useState } from 'react';
import {
  Box, Container, Typography, Tabs, Tab,
  Stepper, Step, StepLabel,
} from '@mui/material';
import GeneratePanel       from './components/GeneratePanel';
import SeedPhrasePanel     from './components/SeedPhrasePanel';
import SeedVerifyPanel     from './components/SeedVerifyPanel';
import WalletDisplayPanel  from './components/WalletDisplayPanel';
import VerifyAddressPanel  from './components/VerifyAddressPanel';
import { generateWallet }  from './wallet';

const STEPS = ['Generate', 'Save seed phrase', 'Verify', 'Wallet ready'];

export default function App() {
  const [tab,    setTab]    = useState(0);
  const [step,   setStep]   = useState(0);
  const [wallet, setWallet] = useState(null);

  const onGenerate = (wordCount) => {
    setWallet(generateWallet(wordCount));
    setStep(1);
  };

  const onRestart = () => {
    setWallet(null);
    setStep(0);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 5 }}>
      <Container maxWidth="md">

        <Box textAlign="center" mb={4}>
          <Typography variant="h4" fontWeight={700}>
            ₿ Bitcoin Wallet Generator
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            BIP39 / BIP84 · runs 100% locally in your browser
          </Typography>
        </Box>

        <Tabs
          value={tab} centered
          onChange={(_, v) => setTab(v)}
          sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Create Wallet" />
          <Tab label="Verify / Restore" />
        </Tabs>

        {tab === 0 && (
          <>
            <Stepper activeStep={step} alternativeLabel sx={{ mb: 4 }}>
              {STEPS.map((label) => (
                <Step key={label}><StepLabel>{label}</StepLabel></Step>
              ))}
            </Stepper>

            {step === 0 && <GeneratePanel onGenerate={onGenerate} />}
            {step === 1 && wallet && (
              <SeedPhrasePanel
                mnemonic={wallet.mnemonic}
                onContinue={() => setStep(2)}
              />
            )}
            {step === 2 && wallet && (
              <SeedVerifyPanel
                mnemonic={wallet.mnemonic}
                onVerified={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && wallet && (
              <WalletDisplayPanel wallet={wallet} onRestart={onRestart} />
            )}
          </>
        )}

        {tab === 1 && <VerifyAddressPanel />}

      </Container>
    </Box>
  );
}
