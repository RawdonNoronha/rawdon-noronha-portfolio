import React from 'react'

const OldCustomLogo = () => {
    return (
        <svg
            viewBox="0 0 39 20"
            xmlns="[w3.org](http://www.w3.org/2000/svg)"
            className="h-5 w-auto fill-gray-900 transition-colors duration-200 dark:fill-white"
            aria-hidden="true"
        >
            {/* Heart icon with animation */}
            <path
                className="origin-center transition-transform duration-[1500ms] group-hover:animate-pulse"
                d="M8.36308 5.18164H11.5457V2H17.909V11.5459H14.7273V14.7275H11.5457V17.9092H8.36308V14.7275H5.18144V11.5459H1.9998V2H8.36308V5.18164Z"
            />
            {/* Face icon with shake animation */}
            <g className="transition-transform duration-[1500ms] group-hover:animate-[shake_0.5s_ease-in-out]">
                <path d="M37.0001 17.9092H21.0909V2H37.0001V17.9092ZM27.4522 8.36133H24.2726V8.36328H27.4542V5.18164H27.4522V8.36133ZM30.6368 8.36328H33.8185V8.36133H30.6397V5.18164H30.6368V8.36328Z" />
                <g transform="translate(1.5, 3)">
                    <rect
                        className="fill-white dark:fill-gray-900"
                        x="24.27"
                        y="5.17999"
                        width="3.18182"
                        height="3.18182"
                    />
                    <rect
                        className="fill-white dark:fill-gray-900"
                        x="30.64"
                        y="5.17999"
                        width="3.18182"
                        height="3.18182"
                    />
                </g>
            </g>
        </svg>
    )
}

export default OldCustomLogo