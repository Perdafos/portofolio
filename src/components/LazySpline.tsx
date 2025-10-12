import { lazy, Suspense, useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';

const SplineComponent = lazy(() => import('@splinetool/react-spline'));

interface LazySplineProps {
    scene: string;
    className?: string;
    fallbackImage?: string;
}

const LazySpline = ({ scene, className = '', fallbackImage }: LazySplineProps) => {
    const isMobile = useIsMobile();
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // If on mobile and there's a fallback image, use it instead of the 3D model
    if (isMobile && fallbackImage) {
        return (
            <img 
                src={fallbackImage} 
                alt="3D Scene" 
                className={className}
                loading="lazy"
            />
        );
    }

    return (
        <div className={className}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                </div>
            )}
            
            <Suspense fallback={null}>
                <SplineComponent 
                    scene={scene} 
                    className={`${className} ${hasError ? 'hidden' : ''}`}
                    onLoad={() => setIsLoading(false)}
                    onError={() => {
                        setHasError(true);
                        setIsLoading(false);
                    }}
                />
            </Suspense>

            {hasError && fallbackImage && (
                <img 
                    src={fallbackImage} 
                    alt="3D Scene Fallback" 
                    className={className}
                    loading="lazy"
                />
            )}
        </div>
    );
};

export default LazySpline;