using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public abstract class MrFlurryDecorator : IMrFlurry
    {
        protected IMrFlurry _mrFlurry; 

        public MrFlurryDecorator(IMrFlurry mrFlurry)
        {
            _mrFlurry = mrFlurry;
        }

        public string IceCreamBase => _mrFlurry.IceCreamBase;
        public abstract string Describe();
        public abstract string Serve();
    }
    }
