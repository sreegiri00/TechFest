
// import { sendOtp } from './utils.js';

// async function testEmail() {
//   try {
//     const result = await sendOtp(
//       'your-receiver@gmail.com',
//       '654321'
//     );

//     console.log('Email result:', result);
//   } catch (error) {
//     console.error('Failed:', error.message);
//   }
// }

// testEmail();



import { sendOtp } from './utils.js';

async function testEmail() {
  try {
    console.log('Sending OTP email...');

    const result = await sendOtp(
      'didild217@gmail.com',
      '654321'
    );

    if (result) {
      console.log('SUCCESS: OTP email sent!');
    } else {
      console.log('Email was not sent. Check SMTP configuration.');
    }

  } catch (error) {
    console.error('FAILED:', error.message);
  }
}

testEmail();
