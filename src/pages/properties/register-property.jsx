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
import { styled } from '@mui/material/styles';
import { useModal } from '../../modal_sytems/DynamicModal';
import { Plans } from '../plans/plans';
import * as Yup from 'yup';
import { Formik, Form } from 'formik';
const steps = ['Property Details', 'Owner Details', 'Facilities', 'Images', 'Plan', 'Preview'];

const propertyTypes = ['Single Room', '1RK', '1BHK', '2BHK', '3BHK', 'Villa'];
const rentTypes = ['Day wise', 'Weekly', 'Monthly', 'Quarterly', '6 months', '1 year'];


const Item = styled('div')(() => ({}));

// Step 1 validation schema
const step0ValidationSchema = Yup.object().shape({
  propertyName: Yup.string().required('Property Name is required'),
  address: Yup.string().required('Address is required'),
  rent_amount: Yup.number()
    .typeError('Rent must be a number')
    .required('Rent is required')
    .positive('Rent must be positive'),
  security_deposit: Yup.number()
    .typeError('Security Deposit must be a number')
    .required('Security Deposit is required')
    .min(0, 'Deposit cannot be negative'),
  property_type: Yup.string().required('Property Type is required'),
  rent_type: Yup.string().required('Rent Type is required')
});

export default function RegisterProperty() {
  const { openModal } = useModal();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});
  const [images, setImages] = React.useState([]);

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);

    const mapped = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file)
    }));

    setImages((prev) => [...prev, ...mapped]);
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const [formData, setFormData] = React.useState({
    propertyName: '',
    address: '',
    rent_amount: '',
    security_deposit: '',
    property_type: '',
    rent_type: '',

    // Owner (Primary)
    primary_owner_name: '',
    primary_owner_address: '',
    primary_owner_phone: '',
    primary_owner_email: '',

    // Owner (Secondary)
    secondary_owner_name: '',
    secondary_owner_address: '',
    secondary_owner_phone: '',
    secondary_owner_email: '',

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
    },
    plan: ''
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

  const inputFields = ({
    category,
    name,
    label,
    value,
    onChange,
    options = [],
    required = false
  }) => {
    switch (category) {
      case 'textfield':
        return (
          <TextField
            fullWidth
            name={name}
            label={label}
            value={value}
            onChange={onChange}
            required={required}
          />
        );

      case 'select':
        return (
          <FormControl fullWidth required={required}>
            <InputLabel>{label}</InputLabel>
            <Select
              name={name}
              value={value}
              label={label}
              onChange={onChange}
            >
              <MenuItem value="">
                <em>Select</em>
              </MenuItem>
              {options.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );

      default:
        return null;
    }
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
              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                  <Item>
                    {/* <TextField
                      fullWidth
                      label="Property Name"
                      value={formData.propertyName}
                      onChange={handleChange('propertyName')}
                      required
                    /> */}
                    {inputFields({
                      category: 'textfield',
                      name: 'propertyName',
                      label: 'Property Name',
                      value: formData.propertyName,
                      onChange: handleChange('propertyName'),
                      required: true
                    })}
                </Item>
              </Grid>
              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Address"
                    value={formData.address}
                    onChange={handleChange('address')}
                    required
                  />
                </Item>
              </Grid>
              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Rent per Month"
                    value={formData.rent_amount}
                    onChange={handleChange('rent_amount')}
                    required
                  />
                </Item>
              </Grid>
              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Security Deposit/Advance Amount"
                    value={formData.security_deposit}
                    onChange={handleChange('security_deposit')}
                    required
                  />
                </Item>
              </Grid>

              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <FormControl fullWidth required>
                      <InputLabel id="property_type">Property Type</InputLabel>
                      <Select
                        labelId="property_type"
                        id="property_type"
                        value={formData.property_type}
                        label="Property Type *"
                        onChange={handleChange('property_type')}
                      >
                      <MenuItem value=""> <em>Select</em> </MenuItem>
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
                </Item>
              </Grid>
              {/* <Grid size={6}> */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <FormControl fullWidth required>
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
                </Item>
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
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Owner Name"
                    value={formData.primary_owner_name}
                    onChange={handleChange('primary_owner_name')}
                    required
                  />
                </Item>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Address"
                    value={formData.primary_owner_address}
                    onChange={handleChange('primary_owner_address')}
                    required
                  />
                </Item>
              </Grid>
            
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Phone No"
                    value={formData.primary_owner_phone}
                    onChange={handleChange('primary_owner_phone')}
                    required
                  />
                </Item>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Email Address"
                    value={formData.primary_owner_email}
                    onChange={handleChange('primary_owner_email')}
                    required
                  />
                </Item>
              </Grid>
            </Grid>
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
              Secondary Contact Details (Owner)
            </Typography>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Owner Name"
                    value={formData.secondary_owner_name}
                    onChange={handleChange('secondary_owner_name')}
                  />
                </Item>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Address"
                    value={formData.secondary_owner_address}
                    onChange={handleChange('secondary_owner_address')}
                  />
                </Item>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Phone No"
                    value={formData.secondary_owner_phone}
                    onChange={handleChange('secondary_owner_phone')}
                  />
                </Item>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
                  <TextField
                    fullWidth
                    label="Email Address"
                    value={formData.secondary_owner_email}
                    onChange={handleChange('secondary_owner_email')}
                  />
                </Item>
              </Grid>
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Facilities
            </Typography>

            <Grid container spacing={3}>

              {/* Drinking Water */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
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
                </Item>
              </Grid>

              {/* Hot Water Shower */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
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
                </Item>
              </Grid>

              {/* Parking */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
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
                </Item>
              </Grid>

              {/* Food */}
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <Item>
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
                </Item>
              </Grid>

            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Property Images
            </Typography>

            {/* Upload Button */}
            <Button
              variant="outlined"
              component="label"
              sx={{ mb: 3 }}
            >
              Upload Images
              <input
                hidden
                multiple
                accept="image/*"
                type="file"
                onChange={handleImageChange}
              />
            </Button>

            {/* Preview Grid */}
            <Grid container spacing={2}>
              {images.map((img, index) => (
                <Grid
                  key={index}
                  size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                >
                  <Item>
                    <Box
                      sx={{
                        position: 'relative',
                        borderRadius: 2,
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'divider'
                      }}
                    >
                      <img
                        src={img.preview}
                        alt="preview"
                        style={{
                          width: '100%',
                          height: 160,
                          objectFit: 'cover'
                        }}
                      />

                      <Button
                        size="small"
                        color="error"
                        onClick={() => handleRemoveImage(index)}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          minWidth: 'auto',
                          px: 1
                        }}
                      >
                        ✕
                      </Button>
                    </Box>
                  </Item>
                </Grid>
              ))}
            </Grid>

            {images.length === 0 && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 2 }}
              >
                No images uploaded yet.
              </Typography>
            )}
          </Box>
        );

      case 4:
        return (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Select a Plan
          </Typography>

          <Plans
            isInput={true}             // still allows radio selection
            showLearnMore={true}       // ensures Learn More button appears
            value={formData.plan}
            onPlanSelect={(plan) => {
              setFormData((prev) => ({ ...prev, plan }));
            }}
          />
        </Box>
      );

      case 5:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Preview Property Details
            </Typography>

            {/* ====================== Property Info ====================== */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Property Information
              </Typography>
              <Typography>Property Name: {formData.propertyName}</Typography>
              <Typography>Address: {formData.address}</Typography>
              <Typography>Rent Amount: ₹{formData.rent_amount}</Typography>
              <Typography>Security Deposit: ₹{formData.security_deposit}</Typography>
              <Typography>Property Type: {formData.property_type}</Typography>
              <Typography>Rent Type: {formData.rent_type}</Typography>
            </Box>

            {/* ====================== Owner Info ====================== */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Primary Owner
              </Typography>
              <Typography>Name: {formData.primary_owner_name}</Typography>
              <Typography>Address: {formData.primary_owner_address}</Typography>
              <Typography>Phone: {formData.primary_owner_phone}</Typography>
              <Typography>Email: {formData.primary_owner_email}</Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2 }}>
                Secondary Owner
              </Typography>
              <Typography>Name: {formData.secondary_owner_name}</Typography>
              <Typography>Address: {formData.secondary_owner_address}</Typography>
              <Typography>Phone: {formData.secondary_owner_phone}</Typography>
              <Typography>Email: {formData.secondary_owner_email}</Typography>
            </Box>

            {/* ====================== Facilities ====================== */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Facilities
              </Typography>
              <Typography>
                Drinking Water: 
                {Object.entries(formData.facilities.drinkingWater)
                  .filter(([_, v]) => v)
                  .map(([k]) => ` ${k}`)
                  .join(', ') || ' None'}
              </Typography>
              <Typography>
                Hot Water Shower: {formData.facilities.hotWaterShower ? 'Yes' : 'No'}
              </Typography>
              <Typography>
                Parking: 
                {Object.entries(formData.facilities.parking)
                  .filter(([_, v]) => v)
                  .map(([k]) => ` ${k}`)
                  .join(', ') || ' None'}
              </Typography>
              <Typography>
                Food: 
                {Object.entries(formData.facilities.food)
                  .filter(([_, v]) => v)
                  .map(([k]) => ` ${k}`)
                  .join(', ') || ' None'}
              </Typography>
            </Box>

            {/* ====================== Plan ====================== */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Selected Plan
              </Typography>
              <Typography>{formData.plan || 'Not Selected'}</Typography>
            </Box>

            {/* ====================== Images ====================== */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Uploaded Images
              </Typography>
              {images.length ? (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  {images.map((img, idx) => (
                    <Grid item key={idx} xs={6} sm={4} md={3}>
                      <Box
                        sx={{
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 1,
                          overflow: 'hidden'
                        }}
                      >
                        <img
                          src={img.preview}
                          alt={`preview-${idx}`}
                          style={{ width: '100%', height: 120, objectFit: 'cover' }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography>No images uploaded.</Typography>
              )}
            </Box>
          </Box>
        );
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
