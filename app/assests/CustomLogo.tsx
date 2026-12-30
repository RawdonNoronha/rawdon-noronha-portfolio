const CustomLogo = () => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="h-9 w-9 text-gray-900 transition-colors duration-200 group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300"
            aria-hidden="true"
        >
            <rect
                x="1"
                y="1"
                width="46"
                height="46"
                rx="12"
                className="fill-transparent stroke-current"
                strokeWidth="1.5"
                opacity="0.22"
            />
            <text
                x="24"
                y="24"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="Elms Sans, Arial, sans-serif"
                fontSize="20"
                fontWeight="700"
                letterSpacing="-1"
                className="fill-current"
            >
                RN
            </text>
        </svg>
    )
}

export default CustomLogo