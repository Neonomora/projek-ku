// app/layout.jsx
export const metadata = {
  title: 'To-Do App',
  description: 'A simple todo list with Next.js and MongoDB',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body style={{
        fontFamily: 'Arial, sans-serif',
        background: '#f4f4f4',
        margin: 0,
        padding: 0,
      }}>
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          background: '#fff',
          padding: '20px',
          minHeight: '100vh',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}>
          {children}
        </div>
      </body>
    </html>
  );
}
