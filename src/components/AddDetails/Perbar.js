import React from 'react'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Addetsilddata from "./add_Details_Data"

const Perbar = () => {
  const breadcrumbs = [


    <Typography key="3" color="text.primary">
      {Addetsilddata[0].Home}
    </Typography>,
    <Typography key="3" color="text.primary">
      {Addetsilddata[0].TrendingAds}
    </Typography>,
    <Typography key="3" color="text.primary">
      {Addetsilddata[0].AdsDetails}
    </Typography>,
    <Typography key="3" color="text.primary">
      {Addetsilddata[0].FiveStarPrintedEmbroideredLawn}
    </Typography>,

  ];
  return (
    <>

      <Stack className=" Perbar_Text_Size  "
        spacing={1} >


        <Breadcrumbs className='Breadcrumbs '
          separator={<NavigateNextIcon className='GreaterSign' />}
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </Stack >

    </>
  )
}

export default Perbar