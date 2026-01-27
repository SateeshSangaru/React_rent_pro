import * as React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Grid,
  Stepper,
  Step,
  StepButton,
  Typography,
  TextField,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  useMediaQuery
} from '@mui/material';
import MainCard from 'components/MainCard';

const steps = ['Property Details', 'Rent Details', 'Owner Details', 'Facilities', 'Images', 'Plan', 'Preview'];

const propertyTypes = ['Single Room', '1RK', '1BHK', '2BHK', '3BHK', 'Villa'];
const rentTypes = ['Day wise', 'Weekly', 'Monthly', 'Quarterly', '6 months', '1 year'];

export default function RegisterProperty() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});
  const [formData, setFormData] = React.useState({
    propertyName: '',
    address: '',
    rent_amount: '',
    security_deposit: '',
    property_type: '',
    rent_type: '',

    // Owner
    ownerName: '',
    owner_address: '',
    ownerContactNo: '',
    owner_email: '',

    facilities: {
      drinkingWater: {
        normal: false,
        cold: false,
        hot: false
      },
      hotWaterShower: false,
      parking: {
        twoWheeler: false,
        fourWheeler: false
      },
      food: {
        veg: false,
        nonVeg: false
      }
    }
  });

  const handleFacilityChange = (section, field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      facilities: {
        ...prev.facilities,
        [section]: typeof prev.facilities[section] === 'object'
          ? {
              ...prev.facilities[section],
              [field]: event.target.checked
            }
          : event.target.checked
      }
    }));
  };


  const totalSteps = () => steps.length;
  const completedSteps = () => Object.keys(completed).length;
  const isLastStep = () => activeStep === totalSteps() - 1;
  const allStepsCompleted = () => completedSteps() === totalSteps();

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? steps.findIndex((_, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleStep = (step) => () => setActiveStep(step);

  const handleComplete = () => {
    setCompleted({ ...completed, [activeStep]: true });
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
    setFormData({ propertyName: '' });
  };

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Property Details
            </Typography>
            <Grid container spacing={2}>
                {/* Property Name */}
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Property Name"
                        value={formData.propertyName}
                        onChange={handleChange('propertyName')}
                        required
                    />
                </Grid>
                {/* Address */}
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Address"
                        value={formData.address}
                        onChange={handleChange('address')}
                        required
                    />
                </Grid>
                {/* Address */}
            </Grid>
            <Grid container spacing={2} mt={3}>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Rent per Month"
                        value={formData.rent_amount}
                        onChange={handleChange('rent_amount')}
                        required
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Security Deposit/Advance Amount"
                        value={formData.security_deposit}
                        onChange={handleChange('security_deposit')}
                        required
                    />
                </Grid>
            </Grid>
            <Grid container spacing={2} mt={3}>
                <Grid item xs={12} md={6}>
                    <FormControl required sx={{ m: 1, minWidth: 120 }}>
                        <InputLabel id="property_type">Property Type</InputLabel>
                        <Select
                            labelId="property_type"
                            id="property_type"
                            value={formData.property_type}
                            label="Property Type *"
                            onChange={handleChange('property_type')}
                            >
                            <MenuItem value="">
                                <em>Select</em>
                            </MenuItem>
                            <MenuItem value={'single_room'}>Single Room</MenuItem>
                            <MenuItem value={'1_rk'}>1 RK</MenuItem>
                            <MenuItem value={'1_bhk'}>1 BHK</MenuItem>
                            <MenuItem value={'2_bhk'}>2 BHK</MenuItem>
                            <MenuItem value={'3_bhk'}>3 BHK</MenuItem>
                            <MenuItem value={'villa'}>Villa</MenuItem>
                            <MenuItem value={'godown'}>Godown</MenuItem>
                            <MenuItem value={'storage_unit'}>Storage Unit</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                    <FormControl required  sx={{ m: 1, minWidth: 120 }}>
                        <InputLabel id="rent_type">Rent Type</InputLabel>
                        <Select
                            labelId="rent_type"
                            id="rent_type"
                            value={formData.rent_type}
                            label="Rent Type *"
                            onChange={handleChange('rent_type')}
                            >
                            <MenuItem value="">
                                <em>Select</em>
                            </MenuItem>
                            <MenuItem value={'day_wise'}>Day-wise</MenuItem>
                            <MenuItem value={'weekly'}>Weekly</MenuItem>
                            <MenuItem value={'monthly'}>Monthly</MenuItem>
                            <MenuItem value={'quarterly'}>Quarterly</MenuItem>
                            <MenuItem value={'half_yearly'}>Half Yearly</MenuItem>
                            <MenuItem value={'yearly'}>Yearly</MenuItem>
                            <MenuItem value={'customize'}>Customize</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>
          </Box>
        );
      case 1:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Primary Contact Details (Owner)
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Owner Name"
                  value={formData.primary_owner_name}
                  onChange={handleChange('primary_owner_name')}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Address"
                  value={formData.primary_owner_address}
                  onChange={handleChange('primary_owner_address')}
                  required
                />
              </Grid>
            </Grid>

            <Grid container spacing={2} mt={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone No"
                  value={formData.primary_owner_phone}
                  onChange={handleChange('primary_owner_phone')}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  value={formData.primary_owner_email}
                  onChange={handleChange('primary_owner_email')}
                  required
                />
              </Grid>
            </Grid>
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
              Secondary Contact Details (Owner)
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Owner Name"
                  value={formData.secondary_owner_name}
                  onChange={handleChange('secondary_owner_name')}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Address"
                  value={formData.secondary_owner_address}
                  onChange={handleChange('secondary_owner_address')}
                />
              </Grid>
            </Grid>
            <Grid container spacing={2} mt={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone No"
                  value={formData.secondary_owner_phone}
                  onChange={handleChange('secondary_owner_phone')}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  value={formData.secondary_owner_email}
                  onChange={handleChange('secondary_owner_email')}
                />
              </Grid>
            </Grid>

          </Box>
        );

      // case 2:
      //   return <Typography sx={{ mt: 3 }}>Facilities selection will be added here…</Typography>;
      case 2:
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Facilities
      </Typography>

      <Grid container spacing={3}>

        {/* Drinking Water */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1">Drinking Water</Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.drinkingWater.normal}
                  onChange={handleFacilityChange('drinkingWater', 'normal')}
                />
              }
              label="Normal"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.drinkingWater.cold}
                  onChange={handleFacilityChange('drinkingWater', 'cold')}
                />
              }
              label="Cold"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.drinkingWater.hot}
                  onChange={handleFacilityChange('drinkingWater', 'hot')}
                />
              }
              label="Hot"
            />
          </FormGroup>
        </Grid>

        {/* Hot Water Shower */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1">Bathroom</Typography>
          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.hotWaterShower}
                  onChange={handleFacilityChange('hotWaterShower')}
                />
              }
              label="Hot Water for Shower"
            />
          </FormGroup>
        </Grid>

        {/* Parking */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1">Parking</Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.parking.twoWheeler}
                  onChange={handleFacilityChange('parking', 'twoWheeler')}
                />
              }
              label="2 Wheeler"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.parking.fourWheeler}
                  onChange={handleFacilityChange('parking', 'fourWheeler')}
                />
              }
              label="4 Wheeler"
            />
          </FormGroup>
        </Grid>

        {/* Food */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1">Food</Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.food.veg}
                  onChange={handleFacilityChange('food', 'veg')}
                />
              }
              label="Veg"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.facilities.food.nonVeg}
                  onChange={handleFacilityChange('food', 'nonVeg')}
                />
              }
              label="Non-Veg"
            />
          </FormGroup>
        </Grid>

      </Grid>
    </Box>
  );

      case 3:
        return <Typography sx={{ mt: 3 }}>Image upload section will be added here…</Typography>;
      case 4:
        return <Typography sx={{ mt: 3 }}>Plan selection will be added here…</Typography>;
      case 5:
        return <Typography sx={{ mt: 3 }}>Form preview will be shown here…</Typography>;
      default:
        return null;
    }
  };

  return (
    <MainCard
      title="Register Property"
      contentSX={{
        width: '100%'
      }}
    >

      <Box sx={{ mt: 3 }}>
        {/* Responsive Stepper */}
        <Stepper
          nonLinear
          activeStep={activeStep}
          orientation={isMobile || isTablet ? 'vertical' : 'horizontal'}
          sx={{ mb: 4 }}
        >
          {steps.map((label, index) => (
            <Step key={label} completed={completed[index]}>
              <StepButton color="inherit" onClick={handleStep(index)}>
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        {allStepsCompleted() ? (
          <>
            <Typography sx={{ mt: 2, mb: 2 }}>
              All steps completed — you&apos;re finished 🎉
            </Typography>
            <Button variant="outlined" onClick={handleReset}>
              Reset
            </Button>
          </>
        ) : (
          <>
            {getStepContent(activeStep)}

            {/* Responsive Buttons */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                pt: 4
              }}
            >
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
              >
                Back
              </Button>

              <Box sx={{ flex: '1 1 auto' }} />

              <Button onClick={handleNext}>
                Next
              </Button>

              {!completed[activeStep] && (
                <Button variant="contained" onClick={handleComplete}>
                  {completedSteps() === totalSteps() - 1 ? 'Finish' : 'Complete Step'}
                </Button>
              )}
            </Box>
          </>
        )}
      </Box>
    </MainCard>
  );
}
