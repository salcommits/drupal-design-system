import Image from 'next/image'
import { motion } from 'framer-motion'

export function LayoutIndex({ children }) {
  // Transitions
  const image = {
    visible: { scale: 1, transition: { duration: 1 } },
    hidden: { scale: 1.1 },
  }
  return (
    <div
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <motion.div
        sx={{ position: 'fixed', top: 0, width: '100%', height: '100%' }}
        initial="hidden"
        animate="visible"
        variants={image}
      >
        <Image
          src="/assets/images/cover.svg"
          alt="Home image"
          fill={true}
          sx={{
            objectFit: 'cover',
            objectPosition: 'center',
            objectRepeat: 'no-repeat',
          }}
        />
      </motion.div>
      <main
        sx={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          width: '100%',
        }}
      >
        {children}
      </main>
    </div>
  )
}
