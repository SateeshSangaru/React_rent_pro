import React, { useState } from 'react';
import { useModal } from '../../modal_sytems/DynamicModal';

import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import Box from '@mui/material/Box';

import MainCard from 'components/MainCard';
import '../properties/accordion.css';

/* ============================== CARD ============================== */
function CardBox({
  title,
  description,
  isInput,
  selected,
  onSelect,
  onLearnMore,
  showLearnMore = false
}) {
  return (
    <Card
      sx={{
        height: '100%',
        position: 'relative',
        border: selected ? '2px solid' : '1px solid',
        borderColor: selected ? 'primary.main' : 'divider'
      }}
    >
      {/* Radio button (only for selection mode) */}
      {isInput && (
        <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
          <Radio checked={selected} onChange={() => onSelect(title)} value={title} />
        </Box>
      )}

      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
          {title}
        </Typography>
        <Typography variant="body2">{description}</Typography>
      </CardContent>

      {/* Learn More button */}
      {showLearnMore && (
        <CardActions>
          <Button size="small" onClick={onLearnMore}>
            Learn More
          </Button>
        </CardActions>
      )}
    </Card>
  );
}

/* ============================== MAIN ============================== */
export function Plans({ isInput = false, value = '', onPlanSelect, showLearnMore = false }) {
  const { openModal } = useModal();
  const [selectedPlan, setSelectedPlan] = useState(value);

  const description =
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.';

  const plans = ['Basic', 'Premium', 'Pro'];

  /* ============================== HANDLERS ============================== */
  const handleSelect = (plan) => {
    setSelectedPlan(plan);
    onPlanSelect?.(plan);
  };

  const openPlanModalHandler = (plan) => {
    let sections = [];

    if (plan === 'Basic') {
      sections = [
        {
          title: 'Basic Plan Details',
          content: {
            'Max Properties': '1',
            'Support Type': 'Email Support',
            Price: '₹499 / month'
          }
        }
      ];
    }

    if (plan === 'Premium') {
      sections = [
        {
          title: 'Premium Plan Details',
          content: {
            'Max Properties': '5',
            'Support Type': 'Email + Phone',
            Price: '₹999 / month'
          }
        }
      ];
    }

    if (plan === 'Pro') {
      sections = [
        {
          title: 'Pro Plan Details',
          content: {
            'Unlimited Properties': 'Yes',
            'Priority Support': '24x7',
            Price: '₹1999 / month'
          }
        }
      ];
    }

    openModal({
      type: 'accordion',
      size: 'md',
      title: `${plan} Plan`,
      sections
    });
  };

  /* ============================== RENDER ============================== */
  return (
    <MainCard title="Plans" content={false}>
      <Grid container spacing={3}>
        {plans.map((plan) => (
          <Grid item xs={12} md={4} key={plan}>
            <CardBox
              title={plan}
              description={description}
              isInput={isInput}
              selected={selectedPlan === plan}
              onSelect={handleSelect}
              onLearnMore={() => openPlanModalHandler(plan)}
              showLearnMore={showLearnMore}
            />
          </Grid>
        ))}
      </Grid>
    </MainCard>
  );
}
