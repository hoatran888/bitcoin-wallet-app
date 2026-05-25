import { useState } from 'react';
import {
  Card, CardContent, Box, Typography, Button,
  ToggleButtonGroup, ToggleButton, FormControlLabel, Checkbox,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import WarningCard from './WarningCard';

export default function GeneratePanel({ onGenerate }) {
  const [wordCount,    setWordCount]    = useState(12);
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <Box>
      <WarningCard />

      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Create a new Bitcoin wallet</Typography>

          <Typography variant="body2" color="text.secondary" mb={3}>
            Your wallet is generated using BIP39 (mnemonic) and BIP84 (native SegWit).
            All cryptography runs locally in your browser — nothing is sent over the network.
          </Typography>

          <Typography variant="subtitle2" color="text.secondary" mb={1}>
            Seed phrase length
          </Typography>
          <ToggleButtonGroup
            value={wordCount}
            exclusive
            onChange={(_, v) => v && setWordCount(v)}
            sx={{ mb: 3 }}
          >
            <ToggleButton value={12}>12 words (128-bit)</ToggleButton>
            <ToggleButton value={24}>24 words (256-bit — extra secure)</ToggleButton>
          </ToggleButtonGroup>

          <FormControlLabel
            control={
              <Checkbox
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
              />
            }
            label="I understand losing the seed phrase means losing the Bitcoin forever."
            sx={{ display: 'block', mb: 3 }}
          />

          <Button
            variant="contained" color="primary" size="large"
            startIcon={<AddCircleOutlineIcon />}
            disabled={!acknowledged}
            onClick={() => onGenerate(wordCount)}
          >
            Generate wallet
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
