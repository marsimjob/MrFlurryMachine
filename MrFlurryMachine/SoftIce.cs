using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class SoftIce : IMrFlurry
    {
        public string IceCreamBase { get; } = "Soft Ice Cream";
        public string Describe()
        {
            return "Silky smooth soft ice cream!";
        }

        public string Serve()
        {
            return "MrFlurry, coming right up!";
        }
    }
}
