import React from 'react';

const Loader = () => {
    return (
        <div className="mx-auto w-full max-w-[600px] px-4 overflow-hidden drop-shadow-2xl">
           
            <div className="flex p-8 justify-center items-center h-[300px] sm:h-[450px]">
                <div className="text-center space-y-6">
                    <div className="w-24 h-24 border-4 border-t-[#00e600] border-gray-700 rounded-full animate-spin mx-auto" />
                    <div className="text-[#00e600] font-semibold text-4xl opacity-90 animate-fadeIn">
                        Almost There...
                    </div>
                
                </div>
            </div>
            
        </div>
    );
}

export default Loader;
