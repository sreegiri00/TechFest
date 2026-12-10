// // import nodemailer from 'nodemailer';

// // export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// // export const pub = (u) => ({
// //   id: u.id, name: u.name, email: u.email, role: u.role,
// //   meals: { Lunch: !!u.meals?.Lunch, Snacks: !!u.meals?.Snacks },
// // });

// // // Returns true if emailed. In development without SMTP, prints the code to server console and returns false.
// // export async function sendOtp(email, code) {
// //   const host = process.env.SMTP_HOST;
// //   const service = process.env.SMTP_SERVICE;

// //   if (!host && !service) {
// //     if (process.env.NODE_ENV === 'production') throw new Error('Email is not configured');
// //     console.log(`[OTP] ${email}: ${code}`);
// //     return false;
// //   }

// //   const port = Number(process.env.SMTP_PORT || (process.env.SMTP_SECURE === 'true' ? 465 : 587));
// //   const secure = process.env.SMTP_SECURE === 'true' || port === 465;

// //   const tls = process.env.SMTP_TLS_REJECT_UNAUTHORIZED === 'false'
// //     ? { rejectUnauthorized: false }
// //     : undefined;

// //   const connectionTimeout = Number(process.env.SMTP_CONNECTION_TIMEOUT || 10000);
// //   const greetingTimeout = Number(process.env.SMTP_GREETING_TIMEOUT || 10000);
// //   const socketTimeout = Number(process.env.SMTP_SOCKET_TIMEOUT || 15000);

// //   const auth = (process.env.SMTP_USER && process.env.SMTP_PASS)
// //     ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
// //     : undefined;

// //   const transportConfig = service
// //     ? {
// //         service,
// //         auth,
// //         connectionTimeout,
// //         greetingTimeout,
// //         socketTimeout,
// //         ...(tls ? { tls } : {}),
// //       }
// //     : {
// //         host,
// //         port,
// //         secure,
// //         auth,
// //         connectionTimeout,
// //         greetingTimeout,
// //         socketTimeout,
// //         ...(tls ? { tls } : {}),
// //       };

// //   const transporter = nodemailer.createTransport(transportConfig);

// //   let fromAddress = process.env.MAIL_FROM;
// //   if (!fromAddress) {
// //     fromAddress = process.env.SMTP_USER
// //       ? `"TechFest Hub" <${process.env.SMTP_USER}>`
// //       : '"TechFest Hub" <noreply@techfest.hub>';
// //   }

// //   try {
// //     await transporter.sendMail({
// //       from: fromAddress,
// //       to: email,
// //       subject: 'Your TechFest Hub Verification Code',
// //       text: `Your TechFest Hub verification code is ${code}. It expires in 10 minutes.`,
// //       html: `<p>Your TechFest Hub verification code is: <b>${code}</b></p><p>It expires in 10 minutes.</p>`,
// //     });
// //     return true;
// //   } catch (error) {
// //     console.error(`[OTP Error] Failed to send email to ${email}:`, error.message || error);
// //     const friendlyError = new Error(
// //       error.code === 'EAUTH'
// //         ? 'Email authentication failed. Please check SMTP credentials.'
// //         : error.code === 'ETIMEDOUT' || error.code === 'ESOCKETTIMEDOUT'
// //         ? 'Email server connection timed out. Please try again.'
// //         : error.code === 'ECONNREFUSED'
// //         ? 'Unable to connect to email server. Connection refused.'
// //         : `Email delivery failed: ${error.message || 'Unknown error'}`
// //     );
// //     friendlyError.originalError = error;
// //     friendlyError.code = error.code;
// //     throw friendlyError;
// //   }
// // }




// import nodemailer from 'nodemailer';
// import dotenv from 'dotenv';

// dotenv.config();

// export async function sendOtp(email, otp) {
//   const { SMTP_HOST, SMTP_SERVICE, SMTP_USER, SMTP_PASS } = process.env;

//   // Check SMTP configuration
//   if (!SMTP_HOST && !SMTP_SERVICE) {
//     if (process.env.NODE_ENV === 'production') {
//       throw new Error('Email is not configured');
//     }

//     console.log(`Development OTP for ${email}: ${otp}`);
//     return false;
//   }

//   const transporter = nodemailer.createTransport({
//     ...(SMTP_SERVICE
//       ? { service: SMTP_SERVICE }
//       : {
//           host: SMTP_HOST,
//           port: Number(process.env.SMTP_PORT || 587),
//           secure: Number(process.env.SMTP_PORT || 587) === 465
//         }),
//     auth: {
//       user: SMTP_USER,
//       pass: SMTP_PASS
//     },
//     connectionTimeout: 10000,
//     greetingTimeout: 10000,
//     socketTimeout: 15000
//   });

//   try {
//     await transporter.sendMail({
//       from: `"TechFest Hub" <${process.env.MAIL_FROM?.match(/<(.+)>/)?.[1] || SMTP_USER}>`,
//       to: email,
//       subject: 'Your TechFest Hub OTP Verification Code',
//       text: `Your OTP is ${otp}. Please do not share this code with anyone.`,
//       html: `
//         <div style="font-family: Arial; padding: 20px;">
//           <h2>TechFest Hub</h2>
//           <p>Your OTP verification code is:</p>
//           <h1 style="color: #578E7E;">${otp}</h1>
//           <p>Please do not share this code with anyone.</p>
//         </div>
//       `
//     });

//     console.log(`OTP email sent successfully to ${email}`);
//     return true;

//   } catch (error) {
//     console.error('Email sending error:', error);

//     if (error.code === 'EAUTH') {
//       throw new Error('Email authentication failed. Check SMTP credentials.');
//     }

//     if (error.code === 'ETIMEDOUT') {
//       throw new Error('Email connection timed out.');
//     }

//     if (error.code === 'ECONNREFUSED') {
//       throw new Error('Connection refused by email server.');
//     }

//     throw error;
//   }
// }




import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export async function sendOtp(email, otp) {
  const { SMTP_HOST, SMTP_SERVICE, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST && !SMTP_SERVICE) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Email is not configured');
    }

    console.log(`Development OTP for ${email}: ${otp}`);
    return false;
  }

  const transporter = nodemailer.createTransport({
    ...(SMTP_SERVICE
      ? { service: SMTP_SERVICE }
      : {
          host: SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT || 587) === 465
        }),
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });

  try {
    await transporter.sendMail({
      from: `"TechFest Hub" <${SMTP_USER}>`,
      to: email,
      subject: 'Your TechFest Hub OTP Verification Code',
      text: `Your OTP is ${otp}. Please do not share this code.`,
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>TechFest Hub</h2>
          <p>Your OTP verification code is:</p>
          <h1 style="color: #578E7E;">${otp}</h1>
          <p>Please do not share this code with anyone.</p>
        </div>
      `
    });

    console.log(`OTP email sent successfully to ${email}`);
    return true;

  } catch (error) {
    console.error('Email sending error:', error);

    if (error.code === 'EAUTH') {
      throw new Error('Email authentication failed. Check SMTP credentials.');
    }

    if (error.code === 'ETIMEDOUT') {
      throw new Error('Email connection timed out.');
    }

    if (error.code === 'ECONNREFUSED') {
      throw new Error('Connection refused by email server.');
    }

    throw error;
  }
}
export const wrap = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
export const pub = (user) => {
  if (!user) return null;

  const obj = user.toObject ? user.toObject() : user;

  const {
    passwordHash,
    password,
    __v,
    ...publicUser
  } = obj;

  return publicUser;
};