import { lazy, Suspense } from 'react';

const SplineComponent = lazy(() => import('@splinetool/react-spline'));

interface LazySplineProps {
    scene: string;
    className?: string;
}

const LazySpline = ({ scene, className = '' }: LazySplineProps) => {
    return (
        <Suspense fallback={
            <div className={`flex items-center justify-center ${className}`}>
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        }>
            <SplineComponent scene={scene} className={className} />
        </Suspense>
    );
};

export default LazySpline;