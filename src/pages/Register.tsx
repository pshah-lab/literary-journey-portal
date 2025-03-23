
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { RegisterForm } from '@/components/AuthForms';
import { motion } from 'framer-motion';

const Register = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="flex flex-col items-center justify-center min-h-[70vh]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold tracking-tight mb-2">Create an account</h1>
              <p className="text-muted-foreground">
                Join our community of book lovers
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-950 rounded-lg shadow-sm border border-border/50 p-6">
              <RegisterForm />
              
              <div className="mt-6 text-center text-sm">
                <p className="text-muted-foreground">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary font-medium hover:underline">
                    Login
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2023 Literary Journey. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Register;
