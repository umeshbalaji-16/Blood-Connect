const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Sends a welcome email upon successful registration.
 */
const sendWelcomeEmail = async (toEmail, name) => {
  try {
    if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@gmail.com') {
      console.log('Skipping welcome email: Email credentials not configured.');
      return;
    }
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: '🩸 Welcome to BloodConnect!',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #f3f4f6;">
          <div style="background: linear-gradient(135deg, #dc2626, #b91c1c); padding: 32px 24px; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">🩸 BloodConnect</h1>
            <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">College Blood Camp</p>
          </div>
          <div style="padding: 32px 24px;">
            <h2 style="color: #111827; margin: 0 0 8px;">Welcome, ${name}!</h2>
            <p style="color: #6b7280; line-height: 1.7; margin: 0 0 24px;">
              Thank you for registering on BloodConnect. Your willingness to participate and potentially save lives is greatly appreciated!
            </p>
            <p style="color: #6b7280; font-size: 13px;">Best regards,<br/><strong style="color: #111827;">BloodConnect Team</strong></p>
          </div>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to: ${toEmail}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

/**
 * Sends a detailed alert email to matching donors with full request info.
 */
const sendBloodAlertEmail = async (emailsArray, requestDetails) => {
  try {
    if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@gmail.com') {
      console.log('Skipping alert email: Email credentials not configured.');
      return;
    }
    if (emailsArray.length === 0) return;

    const { bloodGroupNeeded, patientName, hospital, unitsNeeded, urgency, contactNumber, notes, requesterName } = requestDetails;

    const urgencyBadge = urgency === 'Critical'
      ? '<span style="background:#fef2f2; color:#dc2626; border:1px solid #fee2e2; padding:4px 12px; border-radius:99px; font-size:12px; font-weight:700;">🔴 CRITICAL</span>'
      : urgency === 'Urgent'
        ? '<span style="background:#fffbeb; color:#a16207; border:1px solid #fef3c7; padding:4px 12px; border-radius:99px; font-size:12px; font-weight:700;">🟡 URGENT</span>'
        : '<span style="background:#f0fdf4; color:#15803d; border:1px solid #dcfce7; padding:4px 12px; border-radius:99px; font-size:12px; font-weight:700;">🟢 Normal</span>';

    const row = (label, value) => `
      <tr>
        <td style="padding:10px 16px; color:#6b7280; font-size:13px; border-bottom:1px solid #f3f4f6; width:140px;">${label}</td>
        <td style="padding:10px 16px; color:#111827; font-size:14px; font-weight:600; border-bottom:1px solid #f3f4f6;">${value}</td>
      </tr>`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      bcc: emailsArray,
      subject: `🚨 ${urgency === 'Critical' ? 'CRITICAL' : urgency === 'Urgent' ? 'URGENT' : ''} Blood Request: ${bloodGroupNeeded} needed!`.replace('  ', ' '),
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #f3f4f6;">
          <div style="background: linear-gradient(135deg, #dc2626, #b91c1c); padding: 32px 24px; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">🚨 Blood Request Alert</h1>
            <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Urgent need from BloodConnect</p>
          </div>
          <div style="padding: 32px 24px;">
            <div style="text-align:center; margin-bottom:24px;">
              <div style="display:inline-block; background:#fef2f2; border:2px solid #fee2e2; border-radius:16px; padding:16px 32px;">
                <p style="margin:0 0 4px; color:#dc2626; font-size:12px; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Blood Group Needed</p>
                <p style="margin:0; color:#b91c1c; font-size:36px; font-weight:900;">${bloodGroupNeeded}</p>
              </div>
            </div>

            <table style="width:100%; border-collapse:collapse; background:#f9fafb; border-radius:12px; overflow:hidden; margin-bottom:20px;">
              ${row('Patient Name', patientName || '—')}
              ${row('Hospital', hospital || '—')}
              ${row('Units Needed', unitsNeeded || 1)}
              ${row('Urgency', urgencyBadge)}
              ${row('Contact', contactNumber || '—')}
              ${row('Requested By', requesterName || '—')}
              ${notes ? row('Notes', notes) : ''}
            </table>

            <div style="background:#fffbeb; border:1px solid #fef3c7; border-radius:12px; padding:14px 16px; margin-bottom:24px;">
              <p style="margin:0; color:#a16207; font-size:13px;">
                ⚡ If you can donate, please contact <strong>${contactNumber || 'the requester'}</strong> immediately or check your BloodConnect dashboard.
              </p>
            </div>

            <p style="color:#9ca3af; font-size:12px; text-align:center; margin:0;">
              You are receiving this because your blood type matches the request.<br/>BloodConnect — College Blood Camp
            </p>
          </div>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    console.log(`Blood alert email sent to ${emailsArray.length} potential donors.`);
  } catch (error) {
    console.error('Error sending blood alert email:', error);
  }
};

module.exports = { sendWelcomeEmail, sendBloodAlertEmail };
