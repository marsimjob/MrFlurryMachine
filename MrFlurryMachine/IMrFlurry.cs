using System;
using System.Collections.Generic;
using System.Text;

namespace MrFlurryMachine
{
    public interface IMrFlurry
    {
       public string IceCreamBase { get; }
       public string Describe();
       public string Serve();
    }
}
