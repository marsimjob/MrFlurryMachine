using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class OreoDecorator : MrFlurryDecorator
    {
        public OreoDecorator(IMrFlurry mrFlurry) : base(mrFlurry) { }
        public override string Describe()
        {
           return  _mrFlurry.Describe() + " Sprinkled with Oreos!";
        }
        public override string Serve()
        {
            return "Oreo " + _mrFlurry.Serve();
        }
    }
    }
