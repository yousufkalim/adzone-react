import React, { Component } from 'react';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switchh, { SwitchProps } from '@mui/material/Switch';
import { styled } from '@mui/material/styles';

// import Switch from 'react-switch';
export default function Switch(props) {
  const IOSSwitch = styled((props) => <Switchh focusVisibleClassName='.Mui-focusVisible' disableRipple {...props} />)(
    ({ theme }) => ({
      width: 42,
      height: 25,
      padding: 0,
      '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
          transform: 'translateX(16px)',
          color: '#fff',
          '& + .MuiSwitch-track': {
            backgroundColor: theme.palette.mode === 'dark' ? 'grey' : '#E60965',
            opacity: 1,
            border: 0,
          },
          '&.Mui-disabled + .MuiSwitch-track': {
            opacity: 0.5,
          },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
          color: 'green',
          border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
          color: theme.palette.mode === 'light' ? theme.palette.grey[100] : theme.palette.grey[600],
        },
        '&.Mui-disabled + .MuiSwitch-track': {
          opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
        },
      },
      '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 20,
        height: 20,
      },
      '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        backgroundColor: theme.palette.mode === 'light' ? 'grey' : '#fff',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
          duration: 500,
        }),
      },
    })
  );

  return (
    <>
      <FormControlLabel
        control={<IOSSwitch sx={{ m: 1 }} defaultChecked={props.defaultChecked} color='warning' />}
        onClick={(e) => props.onClick(props.name, e.target.checked)}
      />
    </>
  );
}
