import { useState, useEffect, useRef } from 'react'
import clsx from 'clsx'

export default function LazyImage({
  src,
  alt,
  className,
  wrapperClassName,
  placeholderColor = 'bg-gray-200',
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '100px',
        threshold: 0,
      }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={imgRef}
      className={clsx('relative overflow-hidden', wrapperClassName)}
    >
      {/* Placeholder */}
      <div
        className={clsx(
          'absolute inset-0 transition-opacity duration-300',
          placeholderColor,
          isLoaded ? 'opacity-0' : 'opacity-100'
        )}
      />

      {/* Image */}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={clsx(
            'transition-opacity duration-500',
            isLoaded ? 'opacity-100' : 'opacity-0',
            className
          )}
          onLoad={() => setIsLoaded(true)}
        />
      )}
    </div>
  )
}
