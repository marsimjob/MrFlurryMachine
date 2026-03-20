using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public class DaimDecorator : MrFlurryDecorator
    {
        public DaimDecorator(IMrFlurry mrFlurry) : base(mrFlurry) { }
        public override string Describe()
        {
           return  _mrFlurry.Describe() + " With some Daim crunch!";
        }
        public override string Serve()
        {
            return "Daim " + _mrFlurry.Serve();
        }
    }
    }

