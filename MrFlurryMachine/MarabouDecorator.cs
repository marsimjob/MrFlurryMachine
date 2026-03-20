using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class MarabouDecorator : MrFlurryDecorator
    {
        public MarabouDecorator(IMrFlurry mrFlurry) : base(mrFlurry) { }
        public override string Describe()
        {
           return  _mrFlurry.Describe() + " With love from Marabou!";
        }
        public override string Serve()
        {
            return "Marabou " + _mrFlurry.Serve();
        }
    }
    }
